type Member = { name: string; icon: string; iconBg: string };

const members: Member[] = [
  { name: "Id ultrices", icon: "🅰️", iconBg: "bg-sky-50" },
  { name: "Pretium, pellentesque", icon: "A", iconBg: "bg-red-500 text-white" },
  { name: "Arcu volutpat", icon: "🔷", iconBg: "bg-sky-50" },
  {
    name: "Pretium dictum",
    icon: "Pro",
    iconBg: "bg-black text-white text-[9px] font-semibold",
  },
  { name: "React", icon: "B", iconBg: "bg-violet-600 text-white" },
  { name: "Elit commodo", icon: "⚛️", iconBg: "bg-sky-50" },
];

export default function TeamList() {
  return (
    <div className="rounded-lg bg-white p-6">
      <h2 className="mb-4 text-base font-medium text-black">Team</h2>
      <div className="grid grid-cols-2 gap-x-6 gap-y-4">
        {members.map((m) => (
          <div key={m.name} className="flex items-center gap-2.5">
            <span
              className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded ${m.iconBg}`}
            >
              {m.icon}
            </span>
            <span className="text-[13px] text-black/85">{m.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
