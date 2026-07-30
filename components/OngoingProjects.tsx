type Project = {
  name: string;
  desc: string;
  meta: string;
  time: string;
  icon: string;
  iconBg: string;
};

const projects: Project[] = [
  {
    name: "Alipay",
    desc: "Lorem aliquet est risus pretium, cursus.",
    meta: "Ultrices at viverra",
    time: "7 days ago",
    icon: "🅰️",
    iconBg: "bg-sky-50",
  },
  {
    name: "Angular",
    desc: "Sed facilisis eget elementum quis cum velit massa.",
    meta: "Quis rhoncus",
    time: "3 years ago",
    icon: "A",
    iconBg: "bg-red-500 text-white",
  },
  {
    name: "Alipay",
    desc: "Elit quam adipiscing semper orci malesuada dignissim.",
    meta: "Cras amet",
    time: "7 days ago",
    icon: "🔷",
    iconBg: "bg-sky-50",
  },
  {
    name: "Ant Design Pro",
    desc: "Ac mauris fermentum arcu felis facilisi.",
    meta: "Cras sed",
    time: "3 years ago",
    icon: "Pro",
    iconBg: "bg-black text-white text-[10px] font-semibold",
  },
  {
    name: "Bootstrap",
    desc: "Purus accumsan in sed vestibulum, tellus, nisl.",
    meta: "Quis dui",
    time: "3 years ago",
    icon: "B",
    iconBg: "bg-violet-600 text-white",
  },
  {
    name: "React",
    desc: "Vel enim pulvinar massa pharetra, ultricies sed.",
    meta: "Phasellus sed",
    time: "3 years ago",
    icon: "⚛️",
    iconBg: "bg-sky-50",
  },
];

export default function OngoingProjects() {
  return (
    <div className="rounded-lg bg-white p-6">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-base font-medium text-black">Ongoing Projects</h2>
        <a href="#" className="text-[13px] text-brand text-black">
          All Projects
        </a>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <div key={i}>
            <div className="mb-2 flex items-center gap-2">
              <span
                className={`flex h-6 w-6 items-center justify-center rounded ${p.iconBg}`}
              >
                {p.icon}
              </span>
              <span className="font-medium text-black">{p.name}</span>
            </div>
            <p className="mb-3 text-[13px] leading-5 text-black/45">
              {p.desc}
            </p>
            <div className="flex items-center justify-between text-xs text-black/35">
              <span>{p.meta}</span>
              <span>{p.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
