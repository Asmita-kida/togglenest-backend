require("dotenv").config();
const express = require("express");
const http = require("http");
const mongoose = require("mongoose");
const cors = require("cors");
const { Server } = require("socket.io");

const protect = require('./middleware/authMiddleware');

// MODELS
const Project = require('./models/Project');
const Task = require('./models/Task');
const User = require("./models/User");
const ChatMessage = require("./models/ChatMessage");
const Notification = require("./models/Notification");
const Activity = require('./models/Activity');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

app.use(cors());
app.use(express.json());

// --- SOCKET.IO ---
io.on("connection", (socket) => {
  console.log(`🟢 User Connected: ${socket.id}`);

  // 1. Join Project Rooms
  socket.on("join_room", ({ roomName, userId }) => {
    socket.join(roomName);
    console.log(`User ${userId} joined project room: ${roomName}`);
  });

  // 2. Chat Logic
  socket.on("send_message", ({ roomName, senderName, senderId, message }) => {
    if (!message) return;

    io.to(roomName).emit("receive_message", {
      senderId,
      senderName,
      message,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    });
  });

  // 3. Activity Log Logic (Persistent & Real-time)
  socket.on("task_activity", async (data) => {
    try {
      if (!data.projectId || !data.action) return;

      const newActivity = new Activity({
        projectId: data.projectId,
        userName: String(data.userName || "Unknown User"),
        action: String(data.action)
      });

      const savedActivity = await newActivity.save();

      // Note: your roomName for activities IS the projectId
      io.to(data.projectId).emit("receive_activity", savedActivity);
    } catch (err) {
      console.error("Activity Save Error:", err);
    }
  });

  // 4. Private Notifications
  socket.on("identify", (userId) => {
    socket.join(String(userId));
    console.log(`User ${userId} joined private notification room`);
  });

  socket.on("disconnect", () => {
    console.log(`🔴 User Disconnected: ${socket.id}`);
  });
});

// Activity log
const activityRoutes = require('./routes/activityRoutes');
app.use('/api/activity', protect, activityRoutes);
// --- NOTIFICATION API ---

// Get notifications for logged-in user
app.get("/api/notifications", protect, async (req, res) => {
  try {
    const notifications = await Notification.find({ recipient: req.user._id })
      .sort({ createdAt: -1 })
      .limit(20);

    res.json(notifications || []);
  } catch (err) {
    console.error("Notification Fetch Error:", err);
    res.status(500).json([]);
  }
});

// Mark one as read
app.patch("/api/notifications/:id/read", protect, async (req, res) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      { _id: req.params.id, recipient: req.user._id },
      { isRead: true },
      { new: true }
    );
    res.json(notification);
  } catch (err) {
    res.status(400).json({ message: "Error updating notification" });
  }
});

// Mark all as read
app.patch("/api/notifications/read-all", protect, async (req, res) => {
  try {
    await Notification.updateMany({ recipient: req.user._id, isRead: false }, { isRead: true });
    res.json({ message: "All notifications marked as read" });
  } catch (err) {
    res.status(500).json({ message: "Error updating notifications" });
  }
});

// --- CHAT API ---
app.use("/api/chat", require("./routes/chatRoutes"));
app.get("/api/chat/:roomName", async (req, res) => {
  try {
    const roomName = decodeURIComponent(req.params.roomName); // Handle spaces
    const messages = await ChatMessage.find({ roomName })
      .sort({ createdAt: 1 })
      .populate("sender", "name");

    const formattedMessages = messages.map(msg => ({
      senderName: msg.sender ? msg.sender.name : "Unknown",
      message: msg.message,
      time: msg.createdAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }));

    res.json(formattedMessages);
  } catch (err) {
    res.status(500).json({ message: "Error fetching chat messages" });
  }
});

// --- AUTH ROUTES ---
app.use("/api/auth", require("./routes/authRoutes"));
app.get('/api/users', protect, async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    console.log("Users found in DB:", users.length); // Debugging line
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Error fetching users" });
  }
});

// --- PROJECT ROUTES ---
app.get('/api/projects', async (req, res) => {
  try {
    const projects = await Project.find().populate('manager', 'name');
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: "Error fetching projects" });
  }
});

app.post('/api/projects', protect, async (req, res) => {
  try {
    const newProject = new Project(req.body);
    const savedProject = await newProject.save();

    const isValidId = mongoose.Types.ObjectId.isValid(req.body.manager);

    if (req.body.manager && isValidId) {
      const notification = await Notification.create({
        recipient: req.body.manager,
        type: "project_update",
        title: "Project Assigned",
        message: `You are now the manager of ${String(req.body.name || "a new project")}`,
        link: `/projects/${savedProject._id}`
      });
      io.to(req.body.manager).emit("new_notification", notification);
    }

    res.status(201).json(savedProject);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: "Error creating project: " + err.message });
  }
});

app.delete('/api/projects/:id', async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    await Task.deleteMany({ projectId: req.params.id });
    res.json({ message: "Project and associated tasks deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting project" });
  }
});

// --- TASK ROUTES (Protected by 'protect') ---

app.get('/api/tasks/:projectId', async (req, res) => {
  try {
    const tasks = await Task.find({ projectId: req.params.projectId });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Error fetching tasks" });
  }
});

app.post('/api/tasks', protect, async (req, res) => {
  try {
    const { title, description, status, priority, assignee, dueDate, projectId } = req.body;

    // 1. Create the task
    const newTask = new Task({ title, description, status, priority, assignee, dueDate, projectId });
    const savedTask = await newTask.save();

    // 2. Notification Logic 
    if (assignee && mongoose.Types.ObjectId.isValid(assignee)) {
      const notification = await Notification.create({
        recipient: assignee,
        type: "task_assigned",
        title: "New Task Assigned",
        message: `Task: "${String(title)}" has been assigned to you.`,
        link: `/kanban/${projectId}`
      });

      // Real-time emit
      io.to(String(assignee)).emit("new_notification", notification);
    }

    res.status(201).json(savedTask);
  } catch (err) {
    console.error("Task Creation Error:", err);
    res.status(400).json({ message: "Error creating task" });
  }
});

app.patch('/api/tasks/:id', async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedTask);
  } catch (err) {
    res.status(400).json({ message: "Error updating task" });
  }
});

app.delete('/api/tasks/:id', async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting task" });
  }
});


// --- DATABASE & SERVER START ---
const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    server.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch(err => console.error("❌ MongoDB error:", err.message));
