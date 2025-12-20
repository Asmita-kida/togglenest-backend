// src/components/Sidebar.jsx

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    FiHome, 
    FiSettings, 
    FiUsers, 
    FiLogOut, 
    FiBriefcase,
} from 'react-icons/fi';
import { 
    PRIMARY_YELLOW, 
    ACCENT_RED, 
    DARK_NAVY, 
} from '../color-constants';


const Sidebar = ({ active }) => {
    const navigate = useNavigate();
    
    const navItems = [
        { name: 'Dashboard', icon: FiHome, path: '/dashboard' },
        { name: 'Projects', icon: FiBriefcase, path: '/projects' },
        { name: 'Team', icon: FiUsers, path: '/team' },
        { name: 'Settings', icon: FiSettings, path: '/settings' },
    ];

    const INACTIVE_COLOR = '#9CA3AF'; 
    const HOVER_BACKGROUND = '#374151';
    
    const handleNavigation = (path) => {
        navigate(path);
    };
    
    const handleLogout = () => {
        console.log("[Action] User logged out.");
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
                            <a 
                                onClick={() => handleNavigation(item.path)}
                                style={{ 
                                    display: 'flex', 
                                    alignItems: 'center', 
                                    padding: '15px 30px', 
                                    textDecoration: 'none', 
                                    cursor: 'pointer',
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

export default Sidebar;