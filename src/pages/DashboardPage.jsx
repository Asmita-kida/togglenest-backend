import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiBox, FiCheckCircle, FiClock, FiPlus, FiArrowRight } from 'react-icons/fi';
import Sidebar from '../components/Sidebar';

// Standardized Theme
const DARK_NAVY = '#1E293B';
const BACKGROUND_IVORY = '#F9FAFB';
const ACCENT_TEAL = '#2DD4BF';
const PRIMARY_YELLOW = '#FACC15';

const Dashboard = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        const token = localStorage.getItem("token");
        try {
            const response = await fetch('http://localhost:5000/api/projects', {
                headers: { Authorization: `Bearer ${token}` }
            });
            const data = await response.json();
            // Safety: Ensure we always set an array
            setProjects(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Error fetching dashboard data:", err);
            setProjects([]);
        } finally {
            setLoading(false);
        }
    };

    // --- FIX 1: Safe Metrics (Prevents crash if projects is undefined) ---
    const safeProjects = Array.isArray(projects) ? projects : [];
    const totalProjects = safeProjects.length;
    const completedProjects = safeProjects.filter(p => p && p.progress === 100).length;
    const pendingProjects = totalProjects - completedProjects;

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: BACKGROUND_IVORY }}>
            <Sidebar active="Dashboard" />

            <div style={{ flexGrow: 1, padding: '40px' }}>
                <header style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: DARK_NAVY, margin: 0 }}>
                            Project Overview
                        </h1>
                        <p style={{ color: '#64748B', marginTop: '5px' }}>
                            Welcome back to ToggleNest.
                        </p>
                    </div>
                    <Link to="/projects" style={createBtnStyle}>
                        <FiPlus style={{ marginRight: '8px' }} /> New Project
                    </Link>
                </header>

                <div style={statsGridStyle}>
                    <StatCard icon={<FiBox color={PRIMARY_YELLOW} />} label="Total Projects" value={totalProjects} />
                    <StatCard icon={<FiCheckCircle color="#10B981" />} label="Completed" value={completedProjects} />
                    <StatCard icon={<FiClock color="#F59E0B" />} label="In Progress" value={pendingProjects} />
                </div>

                <div style={{ marginTop: '40px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', color: DARK_NAVY, fontWeight: 700 }}>
                            Recent Activity
                        </h2>
                        <Link to="/projects" style={{ color: ACCENT_TEAL, textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem' }}>
                            View All <FiArrowRight />
                        </Link>
                    </div>

                    {loading ? (
                        <p>Loading projects...</p>
                    ) : (
                        <div style={projectGridStyle}>
                            {safeProjects.slice(0, 3).map(project => (
                                <ProjectCard key={project._id} project={project} />
                            ))}
                            {safeProjects.length === 0 && (
                                <div style={emptyStateStyle}>
                                    <p>No projects found. Create your first project to get started!</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// --- Sub Components ---

const StatCard = ({ icon, label, value }) => (
    <div style={cardStyle}>
        <div style={iconCircleStyle}>{icon}</div>
        <div>
            <p style={{ color: '#64748B', fontSize: '0.9rem', margin: 0 }}>{label}</p>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: DARK_NAVY, margin: 0 }}>{value}</h3>
        </div>
    </div>
);

const ProjectCard = ({ project }) => {
    if (!project) return null;

    return (
        <div style={projectCardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                <span style={badgeStyle(project.priority)}>{String(project.priority || 'Medium')}</span>
                <span style={{ color: '#64748B', fontSize: '0.8rem' }}>
                    {String(project.deadline || 'No Deadline')}
                </span>
            </div>

            <h4 style={{ margin: '0 0 10px 0', fontSize: '1.1rem', color: DARK_NAVY }}>
                {String(project.name || "Unnamed Project")}
            </h4>

            <p style={{ fontSize: '0.85rem', color: '#64748B', marginBottom: '20px' }}>
                Manager: {
                    project.manager && typeof project.manager === 'object'
                        ? String(project.manager.name || "Unknown")
                        : String(project.manager || "Unassigned")
                }
            </p>

            <div style={{ height: '6px', backgroundColor: '#E2E8F0', borderRadius: '3px', overflow: 'hidden', marginBottom: '8px' }}>
                <div
                    style={{
                        width: `${Math.min(100, Math.max(0, project.progress || 0))}%`,
                        height: '100%',
                        backgroundColor: ACCENT_TEAL
                    }}
                />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600 }}>
                <span>Progress</span>
                <span>{project.progress || 0}%</span>
            </div>

            <Link to={`/kanban/${project._id}`} style={viewBoardBtn}>
                View Board
            </Link>
        </div>
    );
};

// --- Styles ---
const statsGridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' };
const projectGridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '25px' };
const cardStyle = { backgroundColor: 'white', padding: '25px', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '20px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' };
const iconCircleStyle = { width: '50px', height: '50px', borderRadius: '12px', backgroundColor: '#F8FAFC', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' };
const projectCardStyle = { backgroundColor: 'white', padding: '20px', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', border: '1px solid #F1F5F9' };
const createBtnStyle = { padding: '12px 24px', backgroundColor: ACCENT_TEAL, color: 'white', borderRadius: '8px', textDecoration: 'none', fontWeight: 700, display: 'flex', alignItems: 'center' };
const badgeStyle = (priority) => ({ padding: '4px 8px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', backgroundColor: priority === 'High' ? '#FEE2E2' : '#E0F2FE', color: priority === 'High' ? '#EF4444' : '#0369A1' });
const viewBoardBtn = { display: 'block', textAlign: 'center', marginTop: '20px', padding: '10px', backgroundColor: '#F1F5F9', color: DARK_NAVY, borderRadius: '6px', textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem' };
const emptyStateStyle = { gridColumn: '1 / -1', textAlign: 'center', padding: '50px', color: '#64748B', backgroundColor: 'white', borderRadius: '16px' };

export default Dashboard;