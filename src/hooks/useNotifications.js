import { useState, useEffect } from 'react';
import io from 'socket.io-client';

const socket = io("http://localhost:5000");

export const useNotifications = () => {
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const userId = localStorage.getItem("userId");
        if (!token || !userId) return;

        // 1. Fetch existing notifications
        fetch("http://localhost:5000/api/notifications", {
            headers: { "Authorization": `Bearer ${token}` }
        })
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setNotifications(data);
                    setUnreadCount(data.filter(n => !n.isRead).length);
                }
            })
            .catch(err => console.error("Fetch error:", err));

        // 2. Setup Socket
        socket.emit("identify", userId);

        const handleNewNotif = (notification) => {
            // Double-check that we aren't adding an object as a title
            if (typeof notification.title === 'string' && typeof notification.message === 'string') {
                setNotifications(prev => [notification, ...prev]);
                setUnreadCount(prev => prev + 1);
            } else {
                console.error("Blocked a malformed notification object:", notification);
            }
        };

        socket.on("new_notification", handleNewNotif);

        return () => {
            socket.off("new_notification", handleNewNotif);
        };
    }, []);

    const markAsRead = async (id) => {
        const token = localStorage.getItem("token");
        await fetch(`http://localhost:5000/api/notifications/${id}/read`, {
            method: 'PATCH',
            headers: { "Authorization": `Bearer ${token}` }
        });
        setNotifications(prev => prev.map(n => n._id === id ? { ...n, isRead: true } : n));
        setUnreadCount(prev => Math.max(0, prev - 1));
    };

    const markAllAsRead = async () => {
        const token = localStorage.getItem("token");
        try {
            const response = await fetch(`http://localhost:5000/api/notifications/read-all`, {
                method: 'PATCH',
                headers: { "Authorization": `Bearer ${token}` }
            });
            if (response.ok) {
                setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
                setUnreadCount(0);
            }
        } catch (err) {
            console.error("Error marking all read:", err);
        }
    };

    return { notifications, unreadCount, markAsRead, markAllAsRead };
};