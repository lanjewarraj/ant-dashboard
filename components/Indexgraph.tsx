"use client";
import Image from 'next/image'

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";

const legend = [
  { label: "Personal", color: "#1677ff", value: 34 },
  { label: "Team", color: "#faad14", value: 22 },
  { label: "Department", color: "#52c41a", value: 23 },
];

export default function RadarCard() {
  return (
    <div className="rounded-lg bg-white p-6">
      <h2 className="mb-2 text-base font-medium text-black">Index</h2>

      <Image
        src="/index.png"
        width={330}
        height={260}
        alt="Picture of the author"
      />

      <div className="mt-2 flex justify-around border-t border-black/5 pt-4">
        {legend.map((l) => (
          <div key={l.label} className="text-center">
            <p className="mb-1 flex items-center justify-center gap-1.5 text-[13px] text-black/45">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: l.color }}
              />
              {l.label}
            </p>
            <p className="text-lg">{l.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
