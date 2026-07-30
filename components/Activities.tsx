type Activity = {
  segments: { text: string; link?: boolean }[];
  time: string;
};

const activities: Activity[] = [
  {
    segments: [
      { text: "Ridiculus tempus " },
      { text: "vitae lectus", link: true },
      { text: " blandit vulputate " },
      { text: "dolor integer", link: true },
      { text: " natoque augue." },
    ],
    time: "7 days ago",
  },
  {
    segments: [
      { text: "Scelerisque " },
      { text: "ultrices tellus", link: true },
      { text: " tellus sed mattis " },
      { text: "egestas", link: true },
      { text: " purus ut vel." },
    ],
    time: "7 days ago",
  },
  {
    segments: [
      { text: "Turpis fringilla " },
      { text: "pellentesque", link: true },
      { text: " adipiscing " },
      { text: "neque sit", link: true },
      { text: "." },
    ],
    time: "7 days ago",
  },
  {
    segments: [
      { text: "Massa viverra " },
      { text: "sed arcu", link: true },
      { text: " scelerisque " },
      { text: "malesuada", link: true },
      { text: "." },
    ],
    time: "7 days ago",
  },
  {
    segments: [
      { text: "Vestibulum lobortis " },
      { text: "nunc duis", link: true },
      { text: " tortor malesuada " },
      { text: "lacinia magna", link: true },
      { text: " proin." },
    ],
    time: "7 days ago",
  },
  {
    segments: [
      { text: "Felis pellentesque " },
      { text: "morbi", link: true },
      { text: " nunc non enim, " },
      { text: "tincidunt maecenas", link: true },
      { text: "." },
    ],
    time: "7 days ago",
  },
];

export default function Activities() {
  return (
    <div className="rounded-lg bg-white p-6">
      <h2 className="mb-4 text-base font-medium text-black">Activities</h2>
      <div className="divide-y divide-black/5">
        {activities.map((a, i) => (
          <div key={i} className="flex gap-3 py-4 first:pt-0 last:pb-0">
            <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm">
              🐨
            </div>
            <div>
              <p className="text-[13px] leading-5 text-black/85">
                {a.segments.map((s, j) =>
                  s.link ? (
                    <a key={j} href="#" className="text-brand hover:underline">
                      {s.text}
                    </a>
                  ) : (
                    <span key={j}>{s.text}</span>
                  )
                )}
              </p>
              <p className="mt-1 text-xs text-black/35">{a.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
