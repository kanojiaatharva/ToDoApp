import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar({ onAddTask }) {
  const link =
    "px-3 py-1 rounded-lg text-sm hover:bg-purple-700/60 transition";
  const active = "bg-purple-700/80";

  return (
    <div className="flex items-center justify-between bg-purple-900/80 backdrop-blur px-6 py-3 shadow-lg">
      <div className="flex items-center gap-6">
        <div className="text-xl font-bold tracking-wide">Todoser</div>
        <nav className="flex gap-2">
          <NavLink to="/board" className={({isActive}) => `${link} ${isActive?active:""}`}>Board</NavLink>
          <NavLink to="/map" className={({isActive}) => `${link} ${isActive?active:""}`}>Map</NavLink>
          <NavLink to="/timeline" className={({isActive}) => `${link} ${isActive?active:""}`}>Chronology</NavLink>
          <NavLink to="/panel" className={({isActive}) => `${link} ${isActive?active:""}`}>Panel</NavLink>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={onAddTask}
          className="bg-pink-500 px-3 py-1 rounded-lg hover:bg-pink-600 transition"
        >
          + New To-Do
        </button>
        {/* <img
          src="https://i.pravatar.cc/40?img=12"
          alt="user"
          className="w-10 h-10 rounded-full border-2 border-pink-400"
        /> */}
      </div>
    </div>
  );
}
