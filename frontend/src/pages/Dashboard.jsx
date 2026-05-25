import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  LineChart,
  Line,
  PieChart,
  Pie,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";

export default function Dashboard() {
  const marks = [
    {
      name: "Nilesh",
      marks: 45,
    },
    {
      name: "Gaurav",
      marks: 46,
    },
    {
      name: "Keshav",
      marks: 99,
    },
    {
      name: "Saloni",
      marks: 55,
    },
  ];

  const COLORS = ["#5EEAD4", "#93C5FD", "#C4B5FD", "#F9A8D4"];

  return (
    <div className="min-h-screen bg-[#0f172a] p-8 text-white">
      <h1 className="text-4xl font-bold mb-10 tracking-wide">
        Student Analytics Dashboard
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* BAR CHART */}
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 shadow-2xl">
          <h2 className="text-2xl font-semibold mb-6 text-slate-200">
            Marks Overview
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={marks}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />

              <XAxis
                dataKey="name"
                stroke="#cbd5e1"
              />

              <YAxis stroke="#cbd5e1" />

              <Tooltip
                contentStyle={{
                  background: "#1e293b",
                  border: "none",
                  borderRadius: "12px",
                  color: "#fff",
                }}
              />

              <Bar
                dataKey="marks"
                radius={[12, 12, 0, 0]}
              >
                {marks.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* LINE CHART */}
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 shadow-2xl">
          <h2 className="text-2xl font-semibold mb-6 text-slate-200">
            Performance Trend
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={marks}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />

              <XAxis
                dataKey="name"
                stroke="#cbd5e1"
              />

              <YAxis stroke="#cbd5e1" />

              <Tooltip
                contentStyle={{
                  background: "#1e293b",
                  border: "none",
                  borderRadius: "12px",
                }}
              />

              <Legend />

              <Line
                type="monotone"
                dataKey="marks"
                stroke="#5EEAD4"
                strokeWidth={4}
                dot={{
                  r: 6,
                  fill: "#5EEAD4",
                }}
                activeDot={{
                  r: 8,
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* PIE CHART */}
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 shadow-2xl lg:col-span-2">
          <h2 className="text-2xl font-semibold mb-6 text-slate-200">
            Student Distribution
          </h2>

          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Tooltip
                contentStyle={{
                  background: "#1e293b",
                  border: "none",
                  borderRadius: "12px",
                }}
              />

              <Legend />

              <Pie
                data={marks}
                dataKey="marks"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={140}
                innerRadius={70}
                paddingAngle={5}
              >
                {marks.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}