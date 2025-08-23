import React from "react";
import TaskCard from "./TaskCard";
import { Draggable } from "@hello-pangea/dnd";

export default function Column({ title, tasks, onEditTask, filterTask }) {
  const visibleTasks = tasks.filter(filterTask); // 👈 apply filters here

  return (
    <div className="min-h-[380px]">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">{title}</h2>
      </div>

      {/* Use flex + gap (not space-y) to avoid layout jump */}
      <div className="flex flex-col gap-3">
        {visibleTasks.map((task, index) => (
          <Draggable key={task.id} draggableId={task.id} index={index}>
            {(provided, snapshot) => (
              <div
                ref={provided.innerRef}
                {...provided.dragHandleProps}
                {...provided.draggableProps}
                style={{
                  ...provided.draggableProps.style,
                  boxShadow: snapshot.isDragging
                    ? "0 10px 18px rgba(0,0,0,.35)"
                    : "none",
                }}
              >
                <TaskCard task={task} onEdit={() => onEditTask(task)} />
              </div>
            )}
          </Draggable>
        ))}
      </div>
    </div>
  );
}
