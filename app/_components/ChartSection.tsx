"use client";
import { useState, useMemo } from "react";
import { Box, Typography } from "@mui/material";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ThreeDotsIcon } from "./icons";

interface ChartStats {
  totalProducts: number;
  stockProducts: number;
  outOfStock: number;
  revenue: number;
}

interface ChartDataPoint {
  day: string;
  value: number;
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function generateData(base: number, isThisWeek: boolean, pattern: "rise" | "steady" | "decline" | "volatile"): ChartDataPoint[] {
  const factor = isThisWeek ? 1 : 0.82;
  const multipliers: Record<string, (i: number) => number> = {
    rise: (i) => 0.65 + i * 0.08,
    steady: (i) => 0.82 + Math.sin(i * 1.2) * 0.06,
    decline: (i) => 1.0 - i * 0.055,
    volatile: (i) => 0.72 + Math.sin(i * 2.1) * 0.12 + (i % 2 === 0 ? 0.06 : -0.04),
  };
  const fn = multipliers[pattern];
  return DAYS.map((day, i) => ({
    day,
    value: Math.round(base * factor * fn(i)),
  }));
}

export default function ChartSection({ stats: propStats }: { stats?: ChartStats; chartData?: never }) {
  const stats = propStats
    ? [
        { label: "Total Products", value: propStats.totalProducts.toLocaleString() },
        { label: "Stock Products", value: propStats.stockProducts.toLocaleString() },
        { label: "Out of Stock", value: propStats.outOfStock.toLocaleString() },
        { label: "Revenue", value: `$${(propStats.revenue / 1000).toFixed(1)}k` },
      ]
    : [];
  const [activeTab, setActiveTab] = useState("This week");
  const [activeStatIndex, setActiveStatIndex] = useState(0);
  const isThisWeek = activeTab === "This week";

  const patterns: Array<"rise" | "steady" | "decline" | "volatile"> = [
    "rise",
    "steady",
    "decline",
    "volatile",
  ];

  const baseValues = propStats
    ? [
        propStats.totalProducts,
        propStats.stockProducts,
        propStats.outOfStock,
        Math.round(propStats.revenue / 100),
      ]
    : [1000, 800, 200, 500];

  const chartData = useMemo(
    () => generateData(baseValues[activeStatIndex] || 1000, isThisWeek, patterns[activeStatIndex]),
    [activeStatIndex, isThisWeek, baseValues[activeStatIndex]]
  );

  return (
    <Box
      sx={{
        bgcolor: "var(--bg-paper)",
        p: 2.5,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        borderRadius: "8px",
        boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.2)",
        height: "100%",
      }}
    >
      {/* Top Row */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography
          sx={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}
        >
          Report for this week
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          {/* Toggle */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              bgcolor: "#EAF8E7",
              borderRadius: "50px",
              p: 0.5,
            }}
          >
            {["This week", "Last week"].map((tab) => (
              <Box
                key={tab}
                onClick={() => setActiveTab(tab)}
                sx={{
                  fontSize: "12px",
                  px: 1.5,
                  py: 0.5,
                  borderRadius: "50px",
                  cursor: "pointer",
                  bgcolor: activeTab === tab ? "white" : "transparent",
                  color: activeTab === tab ? "#4EA674" : "var(--text-secondary)",
                  fontWeight: activeTab === tab ? 600 : 400,
                }}
              >
                {tab}
              </Box>
            ))}
          </Box>
          <Box sx={{ ml: 1 }}>
            <ThreeDotsIcon />
          </Box>
        </Box>
      </Box>

      {/* Stats Row */}
      <Box sx={{ display: "flex", gap: { xs: 1.5, sm: 2, md: 3 }, flexWrap: { xs: "wrap", md: "nowrap" }, overflowX: "auto" }}>
        {stats.map((stat, index) => (
          <Box
            key={stat.label}
            onClick={() => setActiveStatIndex(index)}
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 0.5,
              cursor: "pointer",
              pb: 0.5,
              borderBottom:
                activeStatIndex === index
                  ? "2px solid #4EA674"
                  : "2px solid transparent",
            }}
          >
            <Typography
              sx={{ fontSize: "16px", fontWeight: 700, color: "var(--text-primary)" }}
            >
              {stat.value}
            </Typography>
            <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)" }}>
              {stat.label}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4EA674" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#4EA674" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "var(--text-secondary)" }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "var(--text-secondary)" }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#4EA674",
              border: "none",
              borderRadius: "8px",
              color: "white",
            }}
            labelStyle={{ color: "white", fontWeight: "bold" }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#4EA674"
            strokeWidth={2}
            fill="url(#colorValue)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </Box>
  );
}
