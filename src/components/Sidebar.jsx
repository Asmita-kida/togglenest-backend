import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FiHome, FiGrid, FiUsers, FiSettings, FiLogOut, FiBell } from 'react-icons/fi';
import { useNotifications } from '../hooks/useNotifications';

const DARK_NAVY = '#1E293B';
const PRIMARY_YELLOW = '#FACC15';
const INACTIVE_COLOR = '#9CA3AF';
const HOVER_BACKGROUND = '#334155';

const Sidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
    const [showNotifs, setShowNotifs] = useState(false);
    const notifRef = useRef(null);

    // --- Close dropdown when clicking outside ---
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (notifRef.current && !notifRef.current.contains(event.target)) {
                setShowNotifs(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const navItems = [
        { name: 'Dashboard', icon: FiHome, path: '/dashboard' },
        { name: 'Projects', icon: FiGrid, path: '/projects' },
        { name: 'Team', icon: FiUsers, path: '/team' },
        { name: 'Settings', icon: FiSettings, path: '/settings' },
    ];

    return (
        <div style={sidebarStyle}>
            <div style={{ padding: '40px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: PRIMARY_YELLOW, margin: 0 }}>
                    ToggleNest
                </h2>

                <div
                    ref={notifRef}
                    style={{ position: 'relative', cursor: 'pointer' }}
                    onClick={() => setShowNotifs(!showNotifs)}
                >
                    <FiBell size={24} color={unreadCount > 0 ? PRIMARY_YELLOW : 'white'} />
                    {unreadCount > 0 && <span style={badgeStyle}>{unreadCount}</span>}

                    {/* Notification Dropdown */}
                    {showNotifs && (
                        <div style={notifDropdownStyle} onClick={(e) => e.stopPropagation()}>
                            <div style={notifHeaderStyle}>
                                <span>Notifications</span>
                                {unreadCount > 0 && (
                                    <button
                                        onClick={() => markAllAsRead && markAllAsRead()}
                                        style={markAllBtnStyle}
                                    >
                                        Mark all read
                                    </button>
                                )}
                            </div>

                            <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                                {(Array.isArray(notifications) ? notifications : []).length === 0 ? (
                                    <div style={{ padding: '20px', textAlign: 'center', fontSize: '0.8rem', color: '#9CA3AF' }}>
                                        No new alerts
                                    </div>
                                ) : (
                                    notifications.map(n => (
                                        <div
                                            key={n._id || Math.random()}
                                            onClick={() => {
                                                markAsRead(n._id);
                                                if (n.link) navigate(n.link);
                                                setShowNotifs(false);
                                            }}
                                            style={{
                                                ...notifItemStyle,
                                                backgroundColor: n.isRead ? 'transparent' : 'rgba(250, 204, 21, 0.05)',
                                            }}
                                        >
                                            <div style={{ color: PRIMARY_YELLOW, fontWeight: 700, marginBottom: '2px' }}>
                                                {String(n.title || "Update")}
                                            </div>
                                            <div style={{ color: 'white', opacity: 0.9, lineHeight: '1.3' }}>
                                                {String(n.message || "")}
                                            </div>
                                            <div style={{ color: INACTIVE_COLOR, fontSize: '0.7rem', marginTop: '5px' }}>
                                                {n.createdAt ? new Date(n.createdAt).toLocaleDateString() : 'Just now'}
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <nav style={{ flexGrow: 1 }}>
                {navItems.map((item) => {
                    // Match sub-paths too (e.g. /projects/123 still highlights 'Projects')
                    const isActive = location.pathname.startsWith(item.path);
                    return (
                        <div
                            key={item.name}
                            onClick={() => navigate(item.path)}
                            style={{
                                ...navLinkStyle,
                                color: isActive ? PRIMARY_YELLOW : INACTIVE_COLOR,
                                backgroundColor: isActive ? HOVER_BACKGROUND : 'transparent',
                                borderLeft: isActive ? `4px solid ${PRIMARY_YELLOW}` : '4px solid transparent',
                                fontWeight: isActive ? 700 : 500
                            }}
                        >
                            <item.icon size={22} style={{ marginRight: '15px' }} />
                            <span style={{ fontSize: '1rem' }}>{item.name}</span>
                        </div>
                    );
                })}
            </nav>

            <div onClick={() => { localStorage.clear(); navigate('/login'); }} style={logoutStyle}>
                <FiLogOut size={20} style={{ marginRight: '10px' }} /> Log Out
            </div>
        </div>
    );
};

// --- Styles ---
const sidebarStyle = {
    width: '260px', backgroundColor: DARK_NAVY, color: 'white',
    display: 'flex', flexDirection: 'column', height: '100vh',
    position: 'sticky', top: 0, zIndex: 100, overflow: 'visible'
};

const navLinkStyle = {
    display: 'flex', alignItems: 'center', padding: '15px 30px',
    cursor: 'pointer', transition: 'all 0.2s ease'
};

const notifDropdownStyle = {
    position: 'absolute', left: '265px', top: '40px', width: '320px',
    backgroundColor: '#1E293B', border: '1px solid #334155', borderRadius: '12px',
    boxShadow: '10px 10px 30px rgba(0,0,0,0.5)', zIndex: 9999, color: 'white',
    overflow: 'hidden', display: 'flex', flexDirection: 'column'
};

const notifHeaderStyle = {
    padding: '15px', fontWeight: 'bold', borderBottom: '1px solid #334155',
    display: 'flex', justifyContent: 'space-between', backgroundColor: '#2D3748'
};

const notifItemStyle = {
    padding: '12px 15px', fontSize: '0.85rem', borderBottom: '1px solid #334155',
    cursor: 'pointer', transition: 'background 0.2s'
};

const markAllBtnStyle = {
    background: 'none', border: 'none', color: PRIMARY_YELLOW,
    fontSize: '0.75rem', cursor: 'pointer', fontWeight: 600
};

const badgeStyle = {
    position: 'absolute', top: '-5px', right: '-5px', backgroundColor: '#EF4444',
    color: 'white', fontSize: '10px', borderRadius: '50%', padding: '2px 6px',
    fontWeight: 'bold', border: '2px solid #1E293B'
};

const logoutStyle = {
    padding: '25px 30px', color: '#F87171', cursor: 'pointer',
    borderTop: `1px solid ${HOVER_BACKGROUND}`, display: 'flex',
    alignItems: 'center', fontWeight: 600, transition: '0.2s'
};

export default Sidebar;