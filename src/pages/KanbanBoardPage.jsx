// src/pages/KanbanBoardPage.jsx
import React, { useState } from "react";
import KanbanColumn from "../components/KanbanColumn";
import "../styles/CoreStyles.css";

const initialTasks = {
  "To-Do": [
    { id: "t1", title: "Fix bug", priority: "High", status: "To-Do" },
    { id: "t2", title: "Design mockup", priority: "Medium", status: "To-Do" }
  ],
  "In-Progress": [
    { id: "t3", title: "Write blog post", priority: "Medium", status: "In-Progress" }
  ],
  Done: [
    { id: "t5", title: "Integrate tool", priority: "Low", status: "Done" }
  ]
};

const columnOrder = ["To-Do", "In-Progress", "Done"];

const KanbanBoardPage = () => {
  const [tasks, setTasks] = useState(initialTasks);

  const handleTaskDrop = (taskId, newStatus) => {
    setTasks(prev => {
      // 🔒 Deep copy (NO mutation)
      const updated = {};
      for (const key in prev) {
        updated[key] = [...prev[key]];
      }

      let movedTask = null;
      let fromStatus = null;

      for (const status in updated) {
        const index = updated[status].findIndex(t => t.id === taskId);
        if (index !== -1) {
          movedTask = { ...updated[status][index] };
          fromStatus = status;
          updated[status] = updated[status].filter(t => t.id !== taskId);
          break;
        }
      }

      if (!movedTask) return prev;
      if (fromStatus === newStatus) return prev; // safety net 🛑

      movedTask.status = newStatus;
      updated[newStatus] = [...updated[newStatus], movedTask];

      return updated;
    });
  };

  return (
    <div className="kanban-page">
      <div className="kanban-board-container">
        {columnOrder.map(status => (
          <KanbanColumn
            key={status}
            title={status}
            status={status}
            tasks={tasks[status]}
            handleDrop={handleTaskDrop}
          />
        ))}
      </div>
    </div>
  );
};

export default KanbanBoardPage;
