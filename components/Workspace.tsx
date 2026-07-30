const stats = [
  { label: "Projects", value: "56" },
  { label: "Team Ranking", value: "8/24" },
  { label: "Project Visits", value: "2,233" },
];

export default function Workplace() {
  return (
    <div className="rounded-lg bg-white p-6">
      <h1 className="mb-5 text-xl font-semibold text-black">Workplace</h1>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-2xl">
            🐨
          </div>
          <div>
            <p className="text-base font-medium text-black">
              Good morning, Serati Ma, have a great day!
            </p>
            <p className="mt-1 text-[13px] text-black/45">
              User interaction expert | ant financial service 
            </p>
          </div>
        </div>

        <div className="flex gap-12">
          {stats.map((s) => (
            <div key={s.label} className="text-right">
              <p className="mb-1 text-[13px] text-black/80">{s.label}</p>
              <p className="text-2xl">{s.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
