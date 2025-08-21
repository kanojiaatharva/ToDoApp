import React from "react";

export default function Footer() {
  return (
    <footer className="mt-8 py-5 text-center text-sm opacity-80">
      <div className="container mx-auto">
        <span>© {new Date().getFullYear()} Made By Atharva with React & Tailwind</span>
      </div>
    </footer>
  );
}
