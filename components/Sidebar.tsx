"use client";
import ListItem from "./Sidebar/ListItem";

export default function Sidebar() {
  return (
    <aside className="flex h-screen w-60 flex-shrink-0 flex-col border-r border-black/5 bg-white">
      <div className="flex h-16 items-center gap-2 px-5 text-black">
        <span className="font-semibold">Ant Dashboard</span>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 pt-2 shadow-sm">
        <ListItem />
      </nav>
    </aside>
  );
}
