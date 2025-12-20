import React from 'react';
import '../styles/CoreStyles.css';

const KanbanTaskCard = ({ task, onTaskClick }) => {
    const priorityClass = `priority-${task.priority.toLowerCase()}`;
    const assigneeInitial = task.assignee ? task.assignee.charAt(0) : '?';

    return (
        <div
            className={`task-card card-container ${priorityClass}`}
            draggable="true"
            onDragStart={(e) => { 
                e.dataTransfer.setData('taskId', task.id); 
                e.currentTarget.classList.add('is-dragging'); 
            }}
            onDragEnd={(e) => { 
                e.currentTarget.classList.remove('is-dragging'); 
            }}
            onClick={() => onTaskClick(task.id)}
        >
            <h5 className="task-title" style={{ fontSize: '0.95rem', marginBottom: '8px' }}>
                {task.title}
            </h5>
            
            <div className="task-meta" style={{ display: 'flex', gap: '5px', marginBottom: '10px' }}>
                <span className={`label-priority ${priorityClass}`} style={{ fontSize: '0.65rem', padding: '3px 6px', borderRadius: '4px' }}>
                    {task.priority}
                </span>
                {task.tags && task.tags.slice(0, 2).map(tag => (
                    <span key={tag} style={{ 
                        fontSize: '0.65rem', 
                        padding: '3px 6px', 
                        borderRadius: '4px', 
                        backgroundColor: '#E6E8EB',
                        color: 'var(--color-text-light)'
                    }}>
                        #{tag}
                    </span>
                ))}
            </div>
            
            <div className="task-footer">
                <div style={{display: 'flex', alignItems: 'center'}}>
                    <div style={{width: '20px', height: '20px', borderRadius: '50%', backgroundColor: 'var(--color-primary-blue)', color: 'white', textAlign: 'center', lineHeight: '20px', fontSize: '0.7rem', marginRight: '5px'}}>
                        {assigneeInitial}
                    </div>
                    <span style={{color: 'var(--color-text-dark)', fontWeight: '500', fontSize: '0.8rem'}}>{task.assignee || 'Unassigned'}</span>
                </div>
                
                <span className="task-due-date" style={{ color: 'var(--color-text-light)', fontSize: '0.75rem' }}>
                    🗓 {task.dueDate}
                </span>
            </div>
        </div>
    );
};

export default KanbanTaskCard;