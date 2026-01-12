import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiPlus, FiLoader, FiX } from 'react-icons/fi';
import { io } from "socket.io-client";
import Sidebar from '../components/Sidebar';
import KanbanColumn from '../components/KanbanColumn';
import ProjectChat from "../components/ProjectChat";
import ActivityLog from "../components/ActivityLog";

const socket = io("http://localhost:5000");
const KanbanBoard = () => {
    const { projectId } = useParams();
    const navigate = useNavigate();

    const [project, setProject] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newTask, setNewTask] = useState({
        title: '',
        description: '',
        status: 'Todo',
        priority: 'Medium',
        assignee: '',
        dueDate: ''
    });

    useEffect(() => {
        if (projectId) {
            socket.emit("join_room", {
                roomName: projectId,
                userId: localStorage.getItem("userId")
            });
        }
        fetchUsers();
        fetchBoardData();
    }, [projectId]);

    const fetchUsers = async () => {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:5000/api/users", {
            headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        if (res.ok) setUsers(data);
    };

    const fetchBoardData = async () => {
        const token = localStorage.getItem("token");
        try {
            const projRes = await fetch('http://localhost:5000/api/projects', {
                headers: { Authorization: `Bearer ${token}` }
            });
            const projects = await projRes.json();
            setProject(projects.find(p => p._id === projectId));

            const taskRes = await fetch(`http://localhost:5000/api/tasks/${projectId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            const taskData = await taskRes.json();
            setTasks(taskData);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    //Add Task 
    const handleAddTask = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem("token");
        const userName = localStorage.getItem("userName") || "User";

        try {
            const res = await fetch('http://localhost:5000/api/tasks', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ ...newTask, projectId })
            });

            if (res.ok) {
                const savedTask = await res.json();
                setTasks(prev => [...prev, savedTask]);

                socket.emit("task_activity", {
                    projectId,
                    userName,
                    action: `created new task: "${newTask.title}"`
                });

                setIsModalOpen(false);
                setNewTask({ title: '', description: '', status: 'Todo', priority: 'Medium', assignee: '', dueDate: '' });
            }
        } catch {
            alert("Failed to add task");
        }
    };

    //Handle Drop 
    const handleDrop = (taskId, newStatus) => {
        const taskToUpdate = tasks.find(t => t._id === taskId);
        const oldStatus = taskToUpdate?.status;

        setTasks(prev =>
            prev.map(t => t._id === taskId ? { ...t, status: newStatus } : t)
        );

        const token = localStorage.getItem("token");
        fetch(`http://localhost:5000/api/tasks/${taskId}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ status: newStatus })
        });

        if (oldStatus !== newStatus) {
            socket.emit("task_activity", {
                projectId,
                userName: localStorage.getItem("userName") || "User",
                action: `moved "${taskToUpdate?.title}" from ${oldStatus} to ${newStatus}`
            });
        }
    };

    const handleDeleteTask = async (taskId) => {
        const taskToDelete = tasks.find(t => t._id === taskId);
        const token = localStorage.getItem("token");

        try {
            const res = await fetch(`http://localhost:5000/api/tasks/${taskId}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${token}` }
            });

            if (res.ok) {
                setTasks(prev => prev.filter(t => t._id !== taskId));
                socket.emit("task_activity", {
                    projectId,
                    userName: localStorage.getItem("userName") || "User",
                    action: `deleted task: "${taskToDelete?.title}"`
                });
            }
        } catch (err) {
            console.error("Delete failed", err);
        }
    };

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '100px' }}>
                <FiLoader size={40} className="spin" />
            </div>
        );
    }

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#F1F5F9' }}>
            <Sidebar active="Projects" />

            <div style={{ flexGrow: 1, padding: '30px' }}>
                <header style={{ marginBottom: '30px' }}>
                    <button onClick={() => navigate('/projects')} style={backBtnStyle}>
                        <FiArrowLeft /> Back
                    </button>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
                        <h1 style={{ color: '#1E293B', margin: 0 }}>
                            {typeof project?.name === 'object' ? String(project.name.name) : (project?.name || "Loading...")}
                        </h1>

                        <button onClick={() => setIsModalOpen(true)} style={addBtnStyle}>
                            <FiPlus /> Add Task
                        </button>
                    </div>
                </header>

                {/* 6. Layout: Columns + Activity Log side-by-side */}
                <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', gap: '20px', flex: 1, overflowX: 'auto' }}>
                        {['Todo', 'In Progress', 'Done'].map(status => (
                            <KanbanColumn
                                key={status}
                                title={status}
                                status={status}
                                tasks={tasks.filter(t => t && t.status === status)}
                                handleDrop={handleDrop}
                                onDeleteTask={handleDeleteTask}
                            />
                        ))}
                    </div>

                    {/* Activity Log Sidebar */}
                    <ActivityLog socket={socket} projectId={projectId} />
                </div>
            </div>

            {isModalOpen && (
                <div style={modalOverlayStyle}>
                    <div style={modalContentStyle}>
                        <FiX onClick={() => setIsModalOpen(false)} style={closeIconStyle} />
                        <h2>New Task</h2>
                        <form onSubmit={handleAddTask}>
                            <label style={labelStyle}>Task Title</label>
                            <input required style={inputStyle} value={newTask.title} onChange={e => setNewTask({ ...newTask, title: e.target.value })} />

                            <label style={labelStyle}>Priority</label>
                            <select style={inputStyle} value={newTask.priority} onChange={e => setNewTask({ ...newTask, priority: e.target.value })}>
                                <option>Low</option><option>Medium</option><option>High</option>
                            </select>

                            <label style={labelStyle}>Assignee</label>
                            <select style={inputStyle} value={newTask.assignee} onChange={e => setNewTask({ ...newTask, assignee: e.target.value })}>
                                <option value="">Select</option>
                                {users.map(u => <option key={u._id} value={u._id}>{u.name}</option>)}
                            </select>

                            <label style={labelStyle}>Due Date</label>
                            <input type="date" style={inputStyle} value={newTask.dueDate} onChange={e => setNewTask({ ...newTask, dueDate: e.target.value })} />

                            <button type="submit" style={saveBtnStyle}>Create Task</button>
                        </form>
                    </div>
                </div>
            )}

            {!isModalOpen && (
                <ProjectChat
                    roomName={projectId}
                    userId={localStorage.getItem("userId")}
                    userName={localStorage.getItem("userName") || "User"}
                    socket={socket}
                />
            )}
        </div>
    );
};

const backBtnStyle = { background: 'none', border: 'none', color: '#64748B', cursor: 'pointer', display: 'flex', gap: '5px', fontWeight: 600 };
const addBtnStyle = { padding: '10px 20px', backgroundColor: '#2DD4BF', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, display: 'flex', gap: '5px' };
const modalOverlayStyle = { position: 'fixed', inset: 0, backgroundColor: 'rgba(15,23,42,0.6)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999 };
const modalContentStyle = { background: 'white', padding: '30px', borderRadius: '16px', width: '450px', position: 'relative' };
const closeIconStyle = { position: 'absolute', top: 20, right: 20, cursor: 'pointer' };
const labelStyle = { fontWeight: 600, fontSize: '0.85rem', marginBottom: '5px', display: 'block' };
const inputStyle = { width: '100%', padding: '10px', marginBottom: '15px', borderRadius: '8px', border: '1px solid #E2E8F0' };
const saveBtnStyle = { width: '100%', padding: '12px', backgroundColor: '#2DD4BF', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 700 };

export default KanbanBoard;