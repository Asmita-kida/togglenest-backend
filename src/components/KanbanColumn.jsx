// src/components/KanbanColumn.jsx
import React from "react";
import KanbanTaskCard from "./KanbanTaskCard";
import "../styles/CoreStyles.css";

const KanbanColumn = ({ title, status, tasks, handleDrop }) => {

  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add("is-dragging-over");
  };

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove("is-dragging-over");
  };

  const handleDropAction = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove("is-dragging-over");

    const taskId = e.dataTransfer.getData("taskId");
    if (!taskId) return;

    handleDrop(taskId, status);
  };

  return (
    <div
      className="kanban-column"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDropAction}
    >
      <h3 className="column-title">
        {title} ({tasks.length})
      </h3>

      <div style={{ minHeight: "200px" }}>
        {tasks.map(task => (
          <KanbanTaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
};

export default KanbanColumn;
