const mongoose = require('mongoose');
const Project = require('./models/Project'); // Ensure path is correct
const Task = require('./models/Task');
require('dotenv').config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected for seeding...");

        // Clear existing data (optional)
        await Project.deleteMany({});
        await Task.deleteMany({});

        // Create a Sample Project
        const project = await Project.create({
            name: "ToggleNest Launch",
            status: "In Progress",
            priority: "High",
            deadline: "2025-12-30",
            progress: 50,
            manager: "Asmita"
        });

        // Create Sample Tasks for that project
        await Task.create([
            { projectId: project._id, title: "Design Landing Page", status: "Todo", priority: "High" },
            { projectId: project._id, title: "Setup MongoDB", status: "Done", priority: "Medium" },
            { projectId: project._id, title: "Integrate Kanban API", status: "In Progress", priority: "High" }
        ]);

        console.log("✅ Database seeded with a project and tasks!");
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedData();