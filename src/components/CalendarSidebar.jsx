import React, { useMemo } from "react";

function dateKey(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`; // local date-only key
}

export default function CalendarSidebar({ columns, selectedKey, onPickDate }) {
  const days = useMemo(() => {
    const arr = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const key = dateKey(d);
      const tasks = [];
      columns.forEach((c) =>
        c.tasks.forEach((t) => {
          if (t.dueDate && t.dueDate.slice(0, 10) === key) {
            tasks.push({ ...t, column: c.title });
          }
        })
      );
      arr.push({ date: d, key, tasks });
    }
    return arr;
  }, [columns]);

  return (
    <div className="bg-purple-800/70 rounded-2xl p-4 w-[340px] h-fit">
      <h3 className="text-lg font-semibold mb-4">Calendar</h3>
      <div className="space-y-4">
        {days.map(({ date, key, tasks }) => {
          const active = selectedKey === key;
          return (
            <div key={key}>
              <button
                onClick={() => onPickDate(key)}
                className={`w-full text-left px-3 py-2 rounded-lg 
                  ${active ? "bg-purple-600" : "bg-purple-700/50 hover:bg-purple-700"}`}
              >
                <div className="flex justify-between items-center">
                  <div className="font-medium">
                    {date.toLocaleDateString(undefined, {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })}
                  </div>
                  <div className="text-xs opacity-80">{tasks.length} task(s)</div>
                </div>
              </button>

              {!!tasks.length && active && (
                <ul className="mt-2 pl-4 list-disc">
                  {tasks.map((t) => (
                    <li key={t.id} className="text-sm opacity-90">
                      {t.title} <span className="opacity-60">({t.column})</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
