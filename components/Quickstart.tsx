"use client";

import { Plus } from "lucide-react";

const actions = [
  "Action One",
  "Action Two",
  "Action Three",
  "Action Four",
  "Action Five",
  "Action Six",
];

export default function QuickStart() {
  return (
    <div className="rounded-lg bg-white p-6">
      <h2 className="mb-4 text-base font-medium text-black">Quick start</h2>
      <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-[13px] sm:grid-cols-4">
        {actions.map((a) => (
          <a key={a} href="#" className="text-brand text-black">
            {a}
          </a>
        ))}
        <button className="flex w-fit items-center gap-1 rounded-md border border-brand px-3 py-1 text-brand hover:bg-blue-50">
          <Plus size={14} /> Add
        </button>
      </div>
    </div>
  );
}
