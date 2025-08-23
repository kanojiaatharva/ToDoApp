import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Board from "./components/Board";
import CalendarSidebar from "./components/CalendarSidebar";
import TaskModal from "./components/TaskModal";
import Footer from "./components/Footer";

const STORAGE_KEY = "kanbanData";

export default function App() {
  const [columns, setColumns] = useState([]);
  const [filters, setFilters] = useState({ q: "", tag: "All", day: "" });
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setColumns(JSON.parse(saved).filter((c) => c.id !== "review"));
    } else {
      fetch("/tasks.json")
        .then((r) => r.json())
        .then((json) => {
          const cols = (json.columns || []).filter((c) => c.id !== "review");
          setColumns(cols);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(cols));
        });
    }
  }, []);

  useEffect(() => {
    if (columns.length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(columns));
    }
  }, [columns]);

  // one source of truth for filtering
  const filterTask = useCallback(
    (t) => {
      if (!t) return false;
      const q = filters.q.toLowerCase().trim();

      // 🔍 Match search across title, description, tags
      const byQ =
        !q ||
        t.title.toLowerCase().includes(q) ||
        (t.description || "").toLowerCase().includes(q) ||
        (t.tags || []).some((tag) => tag.toLowerCase().includes(q));

      // 🎯 Match tags exactly
      const byTag =
        filters.tag === "All" ||
        (t.tags || []).some((tag) => tag.toLowerCase() === filters.tag.toLowerCase());

      // 📅 Match due date (string equality only, no Date objects!)
      const byDay = !filters.day || t.dueDate === filters.day;

      return byQ && byTag && byDay;
    },
    [filters]
  );

  const allTags = useMemo(() => {
    const set = new Set(["All"]);
    columns.forEach((c) => c.tasks.forEach((t) => (t.tags || []).forEach((tag) => set.add(tag))));
    return Array.from(set);
  }, [columns]);

  const upsertTask = (task, columnId) => {
    setColumns((prev) =>
      prev.map((c) =>
        c.id === columnId
          ? {
              ...c,
              tasks: c.tasks.some((t) => t.id === task.id)
                ? c.tasks.map((t) => (t.id === task.id ? task : t))
                : [...c.tasks, task],
            }
          : c
      )
    );
  };

  
  const deleteTask = (taskId) => {
    setColumns((prev) =>
      prev.map((c) => ({ ...c, tasks: c.tasks.filter((t) => t.id !== taskId) }))
    );
  };

  const handleAddTask = () => {
    setEditing(null);
    setShowModal(true);
  };
  const handleEditTask = (task) => {
    setEditing(task);
    setShowModal(true);
  };

  return (
    <div className="bg-gradient-to-br from-purple-800 to-indigo-900 min-h-screen text-white">
      <Navbar onAddTask={handleAddTask} />
      <div className="flex gap-6 p-6">
        <Sidebar filters={filters} setFilters={setFilters} allTags={allTags} />
        <div className="flex-1">
          <Routes>
            <Route
              path="/board"
              element={
                <div className="grid grid-cols-[1fr_340px] gap-6">
                  {/* NOTE: pass FULL columns + filter function */}
                  <Board
                    columns={columns}
                    setColumns={setColumns}
                    onEditTask={handleEditTask}
                    filterTask={filterTask}
                  />
                  <CalendarSidebar
                    columns={columns}
                    selectedKey={filters.day}
                    onPickDate={(key) => setFilters((f) => ({ ...f, day: key }))}
                  />
                </div>
              }
            />
            <Route path="/map" element={<Placeholder title="Map" />} />
            <Route path="/timeline" element={<Placeholder title="Timeline" />} />
            <Route path="/panel" element={<Placeholder title="Panel" />} />
            <Route path="/" element={<Navigate to="/board" replace />} />
            <Route path="*" element={<Placeholder title="Not Found" />} />
          </Routes>
        </div>
      </div>
      <Footer />
      {showModal && (
        <TaskModal
          onClose={() => setShowModal(false)}
          initial={editing}
          columns={columns}
          defaultColumnId={columns[0]?.id}
          onSave={(task, columnId) => {
            upsertTask(task, columnId);
            setShowModal(false);
          }}
          onDelete={(id) => {
            deleteTask(id);
            setShowModal(false);
          }}
        />
      )}
    </div>
  );
}

function Placeholder({ title }) {
  return (
    <div className="bg-purple-800/60 rounded-2xl p-8 text-center">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="opacity-80 mt-2">Coming soon…</p>
    </div>
  );
}
