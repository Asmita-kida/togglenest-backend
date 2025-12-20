import React from 'react';
import { Link, useNavigate } from 'react-router-dom'; // <-- useNavigate imported here
import { 
    FiHome, 
    FiSettings, 
    FiUsers, 
    FiLogOut, 
    FiBriefcase, 
    FiZap, 
    FiTarget, 
    FiTrendingUp,
    FiChevronRight
} from 'react-icons/fi';

// --- IMPORTING CONSTANTS ---
import { 
    PRIMARY_YELLOW, 
    ACCENT_TEAL, 
    ACCENT_RED, 
    ACCENT_GREEN, 
    DARK_NAVY, 
    BACKGROUND_IVORY 
} from '../color-constants';


// Dummy data for the dashboard
const projects = [
    { id: 1, name: 'Marketing Campaign Q4', status: 'In Progress', progress: 75, color: PRIMARY_YELLOW },
    { id: 2, name: 'API Integration', status: 'Review', progress: 90, color: ACCENT_TEAL },
    { id: 3, name: 'Website Redesign', status: 'Blocked', progress: 30, color: ACCENT_RED },
];

// --- FUNCTIONAL COMPONENT 1: Sidebar ---
const Sidebar = ({ active }) => {
    const navigate = useNavigate(); // <-- Hook for navigation
    
    const navItems = [
        { name: 'Dashboard', icon: FiHome, path: '/dashboard' },
        { name: 'Projects', icon: FiBriefcase, path: '/projects' },
        { name: 'Team', icon: FiUsers, path: '/team' },
        { name: 'Settings', icon: FiSettings, path: '/settings' },
    ];

    const INACTIVE_COLOR = '#9CA3AF'; 
    const HOVER_BACKGROUND = '#374151';
    
    // Handler for navigation items that don't go to a specific Project link
    const handleNavigation = (path) => {
        // Mock logic for future pages
        if (path === '/team' || path === '/settings') {
            console.log(`[Action] Navigating to future route: ${path}`);
            // navigate(path); // Uncomment when these routes are defined
        } else {
            navigate(path);
        }
    };
    
    // Mock Logout Handler
    const handleLogout = () => {
        console.log("[Action] User logged out.");
        // In a real app: clear tokens, reset auth state
        navigate('/login'); 
    };

    return (
        <div style={{ width: '280px', backgroundColor: DARK_NAVY, color: 'white', padding: '30px 0', borderRight: '1px solid #374151', display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'sticky', top: 0 }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: PRIMARY_YELLOW, padding: '0 30px', marginBottom: '40px' }}>
                ToggleNest
            </h2>
            <nav style={{ flexGrow: 1 }}>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    {navItems.map((item) => (
                        <li key={item.name} style={{ marginBottom: '8px' }}>
                            <a // Using <a> tag with onClick for mock functional routes
                                onClick={() => handleNavigation(item.path)}
                                style={{ 
                                    display: 'flex', 
                                    alignItems: 'center', 
                                    padding: '15px 30px', 
                                    textDecoration: 'none', 
                                    cursor: 'pointer', // Added cursor for clarity
                                    color: active === item.name ? 'white' : INACTIVE_COLOR,
                                    backgroundColor: active === item.name ? HOVER_BACKGROUND : 'transparent',
                                    borderLeft: active === item.name ? `5px solid ${PRIMARY_YELLOW}` : '5px solid transparent',
                                    transition: 'all 0.3s',
                                    fontWeight: active === item.name ? 700 : 500,
                                    fontSize: '1rem'
                                }}
                            >
                                <item.icon size={20} style={{ marginRight: '15px' }} />
                                {item.name}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
            
            {/* Logout Button (Functional) */}
            <a onClick={handleLogout} 
               style={{ 
                   display: 'flex', 
                   alignItems: 'center', 
                   padding: '20px 30px', 
                   textDecoration: 'none', 
                   cursor: 'pointer', 
                   color: ACCENT_RED, 
                   borderTop: '1px solid #374151', 
                   marginTop: '20px' 
            }}>
                <FiLogOut size={20} style={{ marginRight: '15px' }} />
                Log Out
            </a>
        </div>
    );
};

// --- FUNCTIONAL COMPONENT 2: MetricCard (Data Presentation) ---
const MetricCard = ({ title, value, color, icon: Icon }) => (
    <div style={{ 
        padding: '25px', 
        backgroundColor: 'white', 
        borderRadius: '10px', 
        border: '1px solid #E5E7EB',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%'
    }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
            <p style={{ color: '#6B7280', fontSize: '1rem', fontWeight: 500 }}>{title}</p>
            <Icon size={24} style={{ color: color }} /> 
        </div>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: DARK_NAVY }}>{value}</h2>
    </div>
);


// --- FUNCTIONAL COMPONENT 3: ProjectCard (Navigation Link) ---
const ProjectCard = ({ project }) => (
    <div style={{ 
        backgroundColor: 'white', 
        padding: '25px', 
        borderRadius: '10px', 
        border: `1px solid #E5E7EB`,
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.03)'
    }}>
        {/* ... (Existing display logic) ... */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: DARK_NAVY }}>{project.name}</h3>
            <span style={{ 
                fontSize: '0.8rem', 
                fontWeight: 600, 
                color: project.color, 
                backgroundColor: `${project.color}15`, 
                padding: '6px 12px', 
                borderRadius: '6px' 
            }}>
                {project.status}
            </span>
        </div>
        
        <p style={{ color: '#6B7280', fontSize: '0.95rem', marginBottom: '10px' }}>Progress: {project.progress}%</p>
        <div style={{ height: '10px', backgroundColor: '#E5E7EB', borderRadius: '5px' }}>
            <div 
                style={{ 
                    width: `${project.progress}%`, 
                    height: '100%', 
                    backgroundColor: project.color === ACCENT_RED ? ACCENT_RED : ACCENT_GREEN, 
                    borderRadius: '5px' 
                }}
            />
        </div>
        
        {/* FUNCTIONAL LINK: Directs to Kanban Page */}
        <Link 
            to={`/projects/${project.id}/kanban`} 
            style={{ 
                marginTop: '20px', 
                display: 'flex', 
                alignItems: 'center', 
                color: ACCENT_TEAL, 
                fontWeight: 600, 
                textDecoration: 'none',
                fontSize: '0.95rem'
            }}
        >
            View Project 
            <FiChevronRight size={16} style={{ marginLeft: '5px' }} />
        </Link>
    </div>
);


// --- FUNCTIONAL COMPONENT 4: Dashboard (Main Page) ---
const Dashboard = () => {
    
    // Handler for the "New Task" button
    const handleNewTask = () => {
        console.log("[Action] Initiating creation of a new task...");
        alert('Action: Create New Task (Implementation pending)');
        // In a real app: Open a modal or navigate to a task creation form
    };
    
    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: BACKGROUND_IVORY }}>
            <Sidebar active="Dashboard" />
            
            {/* --- Main Content Area --- */}
            <div style={{ flexGrow: 1, padding: '50px' }}>
                
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '50px' }}>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: DARK_NAVY }}>Dashboard Overview</h1>
                    <button 
                        onClick={handleNewTask} // <-- Functional click handler
                        style={{ 
                            padding: '12px 25px', 
                            backgroundColor: PRIMARY_YELLOW, 
                            color: DARK_NAVY, 
                            fontWeight: 700, 
                            border: 'none', 
                            borderRadius: '8px', 
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            fontSize: '1.05rem',
                            boxShadow: '0 4px 6px rgba(255, 195, 0, 0.3)'
                        }}
                    >
                        <FiZap size={20} style={{ marginRight: '8px' }} />
                        New Task
                    </button>
                </header>

                {/* Grid of Key Metrics */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '30px', marginBottom: '60px' }}>
                    <MetricCard title="Total Projects" value="12" color={PRIMARY_YELLOW} icon={FiBriefcase} />
                    <MetricCard title="Open Tasks" value="45" color={ACCENT_TEAL} icon={FiTarget} />
                    <MetricCard title="Team Members" value="8" color={DARK_NAVY} icon={FiUsers} />
                    <MetricCard title="Completion Rate" value="92%" color={ACCENT_GREEN} icon={FiTrendingUp} />
                </div>

                {/* Recent Projects Section */}
                <h2 style={{ fontSize: '1.8rem', fontWeight: 700, color: DARK_NAVY, marginBottom: '30px', borderBottom: '1px solid #E5E7EB', paddingBottom: '15px' }}>
                    Recent Projects
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px' }}>
                    {projects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;