import React, { useEffect, useMemo, useState } from "react";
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
  const [filters, setFilters] = useState({ q: "", tag: "All", dayISO: "" });
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null); // task object when editing

  // load from localStorage or tasks.json
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      setColumns(parsed.filter((c) => c.id !== "review")); // remove Client Review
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

  // Persist on change
  useEffect(() => {
    if (columns.length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(columns));
    }
  }, [columns]);

  // All tags from tasks (for filter dropdown)
  const allTags = useMemo(() => {
    const set = new Set(["All"]);
    columns.forEach((c) =>
      c.tasks.forEach((t) => (t.tags || []).forEach((tag) => set.add(tag)))
    );
    return Array.from(set);
  }, [columns]);

  // Filtered view (search / tag / day)
  const filteredColumns = useMemo(() => {
    if (!columns.length) return [];

    const match = (t) => {
      const byQ =
        !filters.q ||
        t.title.toLowerCase().includes(filters.q.toLowerCase()) ||
        (t.description || "")
          .toLowerCase()
          .includes(filters.q.toLowerCase());

      const byTag =
        filters.tag === "All" ||
        (t.tags || []).map((x) => x.toLowerCase()).includes(filters.tag.toLowerCase());

      const byDay =
        !filters.dayISO ||
        (t.dueDate || "").slice(0, 10) === filters.dayISO.slice(0, 10);

      return byQ && byTag && byDay;
    };

    return columns.map((c) => ({ ...c, tasks: c.tasks.filter(match) }));
  }, [columns, filters]);

  // Create / Update helpers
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

  // When navbar “Add Task” pressed
  const handleAddTask = () => {
    setEditing(null);
    setShowModal(true);
  };

  // Open edit from card
  const handleEditTask = (task) => {
    setEditing(task);
    setShowModal(true);
  };

  return (
    <div className="bg-gradient-to-br from-purple-800 to-indigo-900 min-h-screen text-white">
      <Navbar onAddTask={handleAddTask} />

      <div className="flex gap-6 p-6">
        <Sidebar
          filters={filters}
          setFilters={setFilters}
          allTags={allTags}
        />

        <div className="flex-1">
          <Routes>
            <Route
              path="/board"
              element={
                <div className="grid grid-cols-[1fr_340px] gap-6">
                  <Board
                    columns={filteredColumns}
                    setColumns={setColumns}
                    onEditTask={handleEditTask}
                  />
                  <CalendarSidebar
                    columns={columns}
                    selectedISO={filters.dayISO}
                    onPickDate={(iso) => setFilters((f) => ({ ...f, dayISO: iso }))}
                  />
                </div>
              }
            />
            {/* Placeholder routes */}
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
