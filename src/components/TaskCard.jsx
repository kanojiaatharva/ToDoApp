function humanDate(key) {
  const [y, m, d] = (key || "").split("-");
  if (!y || !m || !d) return "No due date";
  const dt = new Date(Number(y), Number(m) - 1, Number(d));
  return dt.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
}

export default function TaskCard({ task, onEdit }) {
  const due = task.dueDate ? humanDate(task.dueDate.slice(0, 10)) : "No due date";
  return (
    <div onClick={onEdit} className="cursor-pointer bg-purple-600 p-4 rounded-xl shadow hover:shadow-lg transition">
      <h3 className="font-bold">{task.title}</h3>
      {task.description && <p className="text-sm opacity-80 mt-1">{task.description}</p>}
      <div className="flex justify-between items-center mt-3 text-xs">
        <span>{due}</span>
        {task.tags?.length ? (
          <span className="bg-pink-500/90 px-2 py-1 rounded-full">{task.tags[0]}</span>
        ) : null}
      </div>
    </div>
  );
}