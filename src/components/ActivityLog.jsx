import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiActivity, FiClock } from 'react-icons/fi';

const ActivityLog = ({ socket, projectId }) => {
    const [logs, setLogs] = useState([]);

    useEffect(() => {
        if (!projectId) return;

        const token = localStorage.getItem("token");

        axios.get(`http://localhost:5000/api/activity/${projectId}`, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(res => setLogs(Array.isArray(res.data) ? res.data : []))
            .catch(err => console.error("Log Fetch Error:", err));
    }, [projectId]);

    // Listen for live updates
    useEffect(() => {
        if (!socket) return;
        const handleNewActivity = (newLog) => {
            setLogs(prev => [newLog, ...prev].slice(0, 20));
        };
        socket.on("receive_activity", handleNewActivity);
        return () => socket.off("receive_activity", handleNewActivity);
    }, [socket]);

    return (
        <div style={containerStyle}>
            <h3 style={titleStyle}><FiActivity color="#2DD4BF" /> Activity Log</h3>
            <div style={listStyle}>
                {logs.length === 0 && <p style={{ color: '#94a3b8', fontSize: '0.8rem' }}>No history yet.</p>}
                {logs.map((log) => (
                    <div key={log._id || Math.random()} style={itemStyle}>
                        <div style={{ fontWeight: 700, color: '#1E293B' }}>{String(log.userName)}</div>
                        <div style={{ color: '#64748B', margin: '2px 0' }}>{String(log.action)}</div>
                        <div style={timeStyle}>
                            <FiClock size={10} />
                            {new Date(log.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const containerStyle = { width: '280px', background: 'white', borderRadius: '12px', border: '1px solid #E2E8F0', padding: '15px', height: '500px', display: 'flex', flexDirection: 'column' };
const titleStyle = { fontSize: '1rem', fontWeight: 800, marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #F1F5F9', paddingBottom: '10px' };
const listStyle = { flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' };
const itemStyle = { padding: '10px', background: '#F8FAFC', borderRadius: '8px', fontSize: '0.8rem', borderLeft: '3px solid #2DD4BF' };
const timeStyle = { fontSize: '0.7rem', color: '#94A3B8', marginTop: '5px', display: 'flex', alignItems: 'center', gap: '4px' };

export default ActivityLog;