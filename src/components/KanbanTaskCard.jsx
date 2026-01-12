import React from 'react';
import { FiTrash2, FiCalendar } from 'react-icons/fi';
import '../styles/CoreStyles.css';

const KanbanTaskCard = ({ task, onDeleteTask, onTaskClick }) => {
    // Ensure task exists to prevent undefined errors
    if (!task) return null;

    const taskId = task._id || task.id;
    
    // --- SAFE INITIAL CALCULATION ---
    const getInitial = () => {
        if (!task.assignee) return '?';
        // Handle if assignee is a populated object
        if (typeof task.assignee === 'object') {
            const name = task.assignee.name || "";
            return name ? name.charAt(0).toUpperCase() : '?';
        }
        // Handle if assignee is just a string (ID or Name)
        return String(task.assignee).charAt(0).toUpperCase();
    };

    const assigneeInitial = getInitial();
    const priority = String(task.priority || 'Medium').toLowerCase();
    const priorityClass = `priority-${priority}`;

    const handleDelete = (e) => {
        e.stopPropagation();
        if (window.confirm("Delete this task?")) {
            onDeleteTask(taskId);
        }
    };

    return (
        <div
            className={`task-card card-container ${priorityClass}`}
            draggable="true"
            onDragStart={(e) => {
                e.dataTransfer.setData('taskId', taskId);
                e.currentTarget.classList.add('is-dragging');
            }}
            onDragEnd={(e) => {
                e.currentTarget.classList.remove('is-dragging');
            }}
            onClick={() => onTaskClick && onTaskClick(taskId)}
            style={{ position: 'relative', marginBottom: '12px' }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <h5 className="task-title" style={{ fontSize: '0.95rem', marginBottom: '8px', paddingRight: '20px' }}>
                    {/* Always wrap titles in String() */}
                    {String(task.title || "Untitled Task")}
                </h5>
                <FiTrash2
                    onClick={handleDelete}
                    style={{
                        cursor: 'pointer',
                        color: '#94A3B8',
                        transition: '0.2s'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.color = '#EF4444'}
                    onMouseOut={(e) => e.currentTarget.style.color = '#94A3B8'}
                />
            </div>

            <div className="task-meta" style={{ display: 'flex', gap: '5px', marginBottom: '10px' }}>
                <span className={`label-priority ${priorityClass}`} style={{ fontSize: '0.65rem', padding: '3px 6px', borderRadius: '4px' }}>
                    {String(task.priority || "Medium")}
                </span>
            </div>

            <div className="task-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #F1F5F9', paddingTop: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#3B82F6', color: 'white', textAlign: 'center', lineHeight: '24px', fontSize: '0.75rem', marginRight: '8px', fontWeight: 'bold' }}>
                        {assigneeInitial}
                    </div>
                    <span style={{ fontSize: '0.85rem', color: '#1E293B' }}>
                        {/* --- ULTIMATE SAFETY RENDER --- */}
                        {typeof task.assignee === 'object' && task.assignee !== null
                            ? String(task.assignee.name || "Unknown")
                            : String(task.assignee || "Unassigned")}
                    </span>
                </div>

                <span style={{ color: '#64748B', fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: '3px' }}>
                    <FiCalendar size={12} /> {String(task.dueDate || 'No date')}
                </span>
            </div>
        </div>
    );
};

export default KanbanTaskCard;