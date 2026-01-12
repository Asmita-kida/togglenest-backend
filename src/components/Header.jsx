import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNotifications } from '../hooks/useNotifications';
import { FiPlus } from 'react-icons/fi';

const Header = () => {
    const { notifications, unreadCount, markAsRead } = useNotifications();
    const [showDropdown, setShowDropdown] = useState(false);

    return (
        <header style={headerWrapperStyle}>
            <div>
                <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#1E293B', margin: 0 }}>
                    Project Overview
                </h1>
                <p style={{ color: '#64748B', marginTop: '5px' }}>Welcome back to ToggleNest.</p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                {/* Search Bar */}
                <input type="text" placeholder="Search..." style={searchStyle} />

                {/* Notification Bell */}
                <div style={{ position: 'relative', cursor: 'pointer' }} onClick={() => setShowDropdown(!showDropdown)}>
                    <span style={{ fontSize: '1.5rem' }}>🔔</span>
                    {unreadCount > 0 && <span style={badgeStyle}>{unreadCount}</span>}
                    
                    {showDropdown && (
                        <div style={dropdownStyle}>
                            <div style={dropdownHeader}>Notifications</div>
                            {notifications.length === 0 ? (
                                <div style={{ padding: '15px', color: '#64748B' }}>No new alerts</div>
                            ) : (
                                notifications.map(n => (
                                    <div key={n._id} onClick={() => markAsRead(n._id)} style={notificationItemStyle(n.isRead)}>
                                        <strong>{n.title}</strong>
                                        <p style={{ margin: '5px 0 0', fontSize: '0.8rem' }}>{n.message}</p>
                                    </div>
                                ))
                            )}
                        </div>
                    )}
                </div>

                <Link to="/projects" style={createBtnStyle}>
                    <FiPlus style={{ marginRight: '8px' }} /> New Project
                </Link>
            </div>
        </header>
    );
};

// Styles (Condensed for brevity)
const headerWrapperStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' };
const badgeStyle = { position: 'absolute', top: '-5px', right: '-5px', background: '#EF4444', color: 'white', borderRadius: '50%', padding: '2px 6px', fontSize: '10px' };
const dropdownStyle = { position: 'absolute', top: '40px', right: 0, width: '300px', background: 'white', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', borderRadius: '8px', zIndex: 100, border: '1px solid #E2E8F0' };
const searchStyle = { padding: '10px', borderRadius: '8px', border: '1px solid #E2E8F0', width: '200px' };
const dropdownHeader = { padding: '10px', fontWeight: 'bold', borderBottom: '1px solid #E2E8F0' };
const notificationItemStyle = (isRead) => ({ padding: '12px', borderBottom: '1px solid #F1F5F9', backgroundColor: isRead ? 'white' : '#F0FDFA', cursor: 'pointer' });
const createBtnStyle = { padding: '12px 24px', backgroundColor: '#2DD4BF', color: 'white', borderRadius: '8px', textDecoration: 'none', fontWeight: 700, display: 'flex', alignItems: 'center' };

export default Header;