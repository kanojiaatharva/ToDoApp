import React, { useEffect, useState } from "react";

export default function TaskModal({
  onClose,
  initial,               // task when editing
  columns,
  defaultColumnId,
  onSave,                // (task, columnId)
  onDelete,              // (taskId)
}) {
  const [form, setForm] = useState({
    id: "",
    title: "",
    description: "",
    tags: [],
    dueDate: "",
  });
  const [columnId, setColumnId] = useState(defaultColumnId);

  useEffect(() => {
    if (initial) {
      setForm({
        id: initial.id,
        title: initial.title || "",
        description: initial.description || "",
        tags: initial.tags || [],
        dueDate: initial.dueDate || "",
      });
      // find which column contains it
      const inCol =
        columns.find((c) => c.tasks.some((t) => t.id === initial.id))?.id ||
        defaultColumnId;
      setColumnId(inCol);
    } else {
      setForm((f) => ({ ...f, id: Date.now().toString() }));
      setColumnId(defaultColumnId);
    }
  }, [initial, columns, defaultColumnId]);

  const submit = (e) => {
    e.preventDefault();
    const task = {
      ...form,
      tags: (typeof form.tags === "string" ? form.tags.split(",") : form.tags)
        .map((t) => t.trim())
        .filter(Boolean),
    };
    onSave(task, columnId);
  };

  return (
    <div className="fixed inset-0 bg-black/50 grid place-items-center z-50">
      <div className="bg-purple-900 w-full max-w-lg rounded-2xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">{initial ? "Edit Task" : "New Task"}</h3>
          <button onClick={onClose} className="opacity-80 hover:opacity-100">✕</button>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="text-sm opacity-80">Title</label>
            <input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="mt-1 w-full px-3 py-2 rounded-lg text-black"
              required
            />
          </div>

          <div>
            <label className="text-sm opacity-80">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="mt-1 w-full px-3 py-2 rounded-lg text-black"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm opacity-80">Tags (comma separated)</label>
              <input
                value={Array.isArray(form.tags) ? form.tags.join(", ") : form.tags}
                onChange={(e) => setForm({ ...form, tags: e.target.value })}
                className="mt-1 w-full px-3 py-2 rounded-lg text-black"
                placeholder="UI, Research"
              />
            </div>

            <div>
              <label className="text-sm opacity-80">Due date</label>
              <input
                type="date"
                value={form.dueDate ? form.dueDate.slice(0,10) : ""}
                onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                className="mt-1 w-full px-3 py-2 rounded-lg text-black"
              />
            </div>
          </div>

          <div>
            <label className="text-sm opacity-80">Column</label>
            <select
              value={columnId}
              onChange={(e) => setColumnId(e.target.value)}
              className="mt-1 w-full px-3 py-2 rounded-lg text-black"
            >
              {columns.map((c) => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>
          </div>

          <div className="flex justify-between items-center pt-2">
            {initial ? (
              <button
                type="button"
                onClick={() => onDelete(form.id)}
                className="text-red-300 hover:text-red-200"
              >
                Delete
              </button>
            ) : <div />}

            <div className="flex gap-3">
              <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg bg-purple-700 hover:bg-purple-600">Cancel</button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-pink-500 hover:bg-pink-600">
                {initial ? "Save" : "Create"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
