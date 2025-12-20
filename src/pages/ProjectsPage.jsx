import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiGrid, FiPlus, FiChevronUp, FiChevronDown } from 'react-icons/fi';
import Sidebar from '../components/Sidebar'; 

// --- Color Constants (For visual consistency) ---
const DARK_NAVY = '#1E293B';
const BACKGROUND_IVORY = '#F9FAFB';
const ACCENT_TEAL = '#2DD4BF';
const PRIMARY_YELLOW = '#F59E0B';
const ACCENT_RED = '#EF4444';
const ACCENT_GREEN = '#10B981';

// --- MOCK PROJECT DATA ---
const initialProjects = [
    {
        id: '99', // Matches the ID used in the previous Kanban component
        name: 'Website Redesign & Launch',
        status: 'In Progress',
        priority: 'High',
        deadline: '2025-12-31',
        progress: 65,
        manager: 'Alex Chen'
    },
    {
        id: 'P002',
        name: 'Q1 2026 Marketing Strategy',
        status: 'Planning',
        priority: 'Medium',
        deadline: '2026-01-15',
        progress: 10,
        manager: 'Sarah Lee'
    },
    {
        id: 'P003',
        name: 'Server Infrastructure Migration',
        status: 'Complete',
        priority: 'High',
        deadline: '2025-11-01',
        progress: 100,
        manager: 'David Kim'
    },
    {
        id: 'P004',
        name: 'Mobile App Feature: Dark Mode',
        status: 'On Hold',
        priority: 'Low',
        deadline: '2026-03-01',
        progress: 30,
        manager: 'Alex Chen'
    },
];

// Helper function for progress bar styling
const getProgressColor = (progress) => {
    if (progress === 100) return ACCENT_GREEN;
    if (progress > 50) return ACCENT_TEAL;
    return PRIMARY_YELLOW;
};

// Helper function for status badge styling
const getStatusBadgeStyle = (status) => {
    switch (status) {
        case 'In Progress': return { backgroundColor: ACCENT_TEAL, color: 'white' };
        case 'Planning': return { backgroundColor: PRIMARY_YELLOW, color: DARK_NAVY };
        case 'Complete': return { backgroundColor: ACCENT_GREEN, color: 'white' };
        case 'On Hold': return { backgroundColor: ACCENT_RED, color: 'white' };
        default: return { backgroundColor: '#E5E7EB', color: DARK_NAVY };
    }
};

const ProjectsPage = () => {
    const [projects, setProjects] = useState(initialProjects);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'ascending' });

    // --- Filtering Logic ---
    const filteredProjects = projects.filter(project => 
        project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.manager.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // --- Sorting Logic ---
    const sortedProjects = [...filteredProjects].sort((a, b) => {
        const key = sortConfig.key;
        if (a[key] < b[key]) {
            return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[key] > b[key]) {
            return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
    });

    const requestSort = (key) => {
        let direction = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };
    
    // Sort Icon helper
    const getSortIcon = (key) => {
        if (sortConfig.key !== key) return null;
        return sortConfig.direction === 'ascending' ? <FiChevronUp size={12} /> : <FiChevronDown size={12} />;
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: BACKGROUND_IVORY }}>
            {/* Sidebar (Assuming this component exists) */}
            <Sidebar active="Projects" /> 

            {/* Main Content Area */}
            <div style={{ flexGrow: 1, padding: '30px 50px' }}>
                
                {/* Header */}
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                    <h1 style={{ fontSize: '2rem', fontWeight: 800, color: DARK_NAVY }}>
                        <FiGrid size={28} style={{ marginRight: '15px', verticalAlign: 'middle', color: ACCENT_TEAL }} />
                        All Projects ({sortedProjects.length})
                    </h1>
                    <button style={{ padding: '10px 20px', backgroundColor: ACCENT_TEAL, color: 'white', fontWeight: 600, border: 'none', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                        <FiPlus size={20} style={{ marginRight: '5px' }} /> New Project
                    </button>
                </header>

                {/* Filters & Search */}
                <div style={{ marginBottom: '25px', display: 'flex', gap: '20px' }}>
                    <input
                        type="text"
                        placeholder="Search projects by name or manager..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ padding: '10px 15px', border: '1px solid #D1D5DB', borderRadius: '8px', width: '400px' }}
                    />
                    {/* Add Filter buttons here later (e.g., Filter by Status) */}
                </div>

                {/* Project Table */}
                <div style={{ backgroundColor: 'white', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)', overflow: 'hidden' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#F3F4F6', borderBottom: '2px solid #E5E7EB', color: DARK_NAVY }}>
                                {['Name', 'Status', 'Priority', 'Progress', 'Deadline', 'Manager'].map(header => (
                                    <th 
                                        key={header}
                                        onClick={() => requestSort(header.toLowerCase().replace(' ', ''))}
                                        style={{ padding: '15px', textAlign: 'left', cursor: 'pointer', fontWeight: 700, whiteSpace: 'nowrap' }}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                                            {header}
                                            {getSortIcon(header.toLowerCase().replace(' ', ''))}
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {sortedProjects.map((project, index) => (
                                <tr key={project.id} style={{ borderBottom: index < sortedProjects.length - 1 ? '1px solid #F3F4F6' : 'none' }}>
                                    
                                    {/* Name (Link to Kanban Board) */}
                                    <td style={{ padding: '15px' }}>
                                        <Link 
                                            to={`/kanban/${project.id}`} 
                                            style={{ color: ACCENT_TEAL, textDecoration: 'none', fontWeight: 600 }}
                                        >
                                            {project.name}
                                        </Link>
                                    </td>
                                    
                                    {/* Status */}
                                    <td style={{ padding: '15px' }}>
                                        <span style={{ 
                                            ...getStatusBadgeStyle(project.status), 
                                            padding: '4px 10px', 
                                            borderRadius: '5px', 
                                            fontSize: '0.8rem',
                                            fontWeight: 600
                                        }}>
                                            {project.status}
                                        </span>
                                    </td>
                                    
                                    {/* Priority */}
                                    <td style={{ padding: '15px', fontWeight: 600, color: project.priority === 'High' ? ACCENT_RED : DARK_NAVY }}>{project.priority}</td>
                                    
                                    {/* Progress Bar */}
                                    <td style={{ padding: '15px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <div style={{ width: '100px', height: '8px', backgroundColor: '#E5E7EB', borderRadius: '4px', overflow: 'hidden' }}>
                                                <div style={{ 
                                                    width: `${project.progress}%`, 
                                                    height: '100%', 
                                                    backgroundColor: getProgressColor(project.progress) 
                                                }} />
                                            </div>
                                            <span style={{ fontSize: '0.9rem', color: DARK_NAVY, fontWeight: 600 }}>{project.progress}%</span>
                                        </div>
                                    </td>
                                    
                                    {/* Deadline */}
                                    <td style={{ padding: '15px', color: '#6B7280' }}>{project.deadline}</td>
                                    
                                    {/* Manager */}
                                    <td style={{ padding: '15px', fontWeight: 500, color: DARK_NAVY }}>{project.manager}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            </div>
        </div>
    );
};

export default ProjectsPage;