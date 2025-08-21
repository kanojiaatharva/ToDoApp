import React from "react";
import Column from "./Column";
import { DragDropContext, Droppable } from "@hello-pangea/dnd";

export default function Board({ columns, setColumns, onEditTask }) {
  const onDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;

    const fromId = source.droppableId;
    const toId = destination.droppableId;

    const draft = columns.map((c) => ({ ...c, tasks: [...c.tasks] }));

    const sourceCol = draft.find((c) => c.id === fromId);
    const destCol = draft.find((c) => c.id === toId);

    const [moved] = sourceCol.tasks.splice(source.index, 1);
    destCol.tasks.splice(destination.index, 0, moved);

    setColumns(draft);
    localStorage.setItem("kanbanData", JSON.stringify(draft));
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="grid grid-cols-3 gap-6">
        {columns.map((col) => (
          <Droppable key={col.id} droppableId={col.id}>
            {(provided, snapshot) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className={`rounded-2xl bg-purple-700/70 p-4 transition 
                  ${snapshot.isDraggingOver ? "outline outline-2 outline-pink-400/60" : ""}`}
                style={{ minHeight: 420 }}
              >
                <Column
                  columnId={col.id}
                  title={col.title}
                  tasks={col.tasks}
                  onEditTask={onEditTask}
                />
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
}
