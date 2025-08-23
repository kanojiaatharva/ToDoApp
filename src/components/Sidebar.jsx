import React from "react";

export default function Sidebar({ filters, setFilters, allTags }) {
  return (
    <div className="bg-purple-800/70 p-4 rounded-2xl w-64 shadow-lg h-fit">
      <h2 className="text-lg font-semibold mb-4">Quick Filters</h2>

      {/* 🔍 Search */}
      <input
        value={filters.q}
        onChange={(e) =>
          setFilters((f) => ({ ...f, q: e.target.value }))
        }
        type="text"
        placeholder="Search..."
        className="w-full px-3 py-2 rounded-lg text-black"
      />

      {/* 🏷️ Tag Dropdown */}
      <div className="mt-4">
        <label className="text-sm opacity-80">Tag</label>
        <select
          value={filters.tag}
          onChange={(e) =>
            setFilters((f) => ({ ...f, tag: e.target.value }))
          }
          className="mt-1 w-full px-3 py-2 rounded-lg text-black"
        >
          <option value="All">All</option>
          {allTags.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      {/* ♻ Reset */}
      <button
        onClick={() => setFilters({ q: "", tag: "All", day: null })}
        className="mt-4 w-full bg-purple-600 px-3 py-2 rounded-lg hover:bg-purple-500"
      >
        Reset Filters
      </button>
    </div>
  );
}
