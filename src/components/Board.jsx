import React from "react";
import Column from "./Column";
import { DragDropContext, Droppable } from "@hello-pangea/dnd";

export default function Board({ columns, setColumns, onEditTask, filterTask }) {
  const onDragEnd = (result) => {
    const { source, destination, draggableId } = result;
    if (!destination) return;

    const fromId = source.droppableId;
    const toId = destination.droppableId;

    // clone full data (not filtered)
    const draft = columns.map((c) => ({ ...c, tasks: [...c.tasks] }));
    const sourceCol = draft.find((c) => c.id === fromId);
    const destCol = draft.find((c) => c.id === toId);

    // remove from FULL source by id (not by filtered index)
    const fromIdxFull = sourceCol.tasks.findIndex((t) => t.id === draggableId);
    const [moved] = sourceCol.tasks.splice(fromIdxFull, 1);

    // figure out where to insert in FULL dest using filtered ordering
    const visibleDest = destCol.tasks.filter(filterTask);
    const beforeId = visibleDest[destination.index]?.id; // item we should come before

    const insertIdxFull = beforeId
      ? destCol.tasks.findIndex((t) => t.id === beforeId)
      : destCol.tasks.length;

    destCol.tasks.splice(insertIdxFull, 0, moved);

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
                  filterTask={filterTask}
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
