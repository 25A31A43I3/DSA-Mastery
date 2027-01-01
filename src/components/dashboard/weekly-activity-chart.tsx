"use client";

import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function WeeklyActivityChart({
  data,
}: {
  data: { label: string; date: string; minutes: number; solved: number }[];
}) {
  return (
    <div className="h-60 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis
            dataKey="label"
            stroke="#94a3b8"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="#94a3b8"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            unit="m"
          />
          <Tooltip
            contentStyle={{
              borderRadius: "12px",
              backgroundColor: "#0f172a",
              border: "1px solid rgba(148,163,184,0.2)",
              color: "#f8fafc",
              fontSize: "12px",
            }}
          />
          <Bar
            dataKey="minutes"
            name="Minutes Studied"
            fill="#6366f1"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
