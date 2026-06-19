"use client";
import { useState } from "react";
import { Box, Typography } from "@mui/material";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { MoreActionIcon } from "./icons";
import CustomerStatsRow from "./CustomerStatsRow";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function generateData(base: number, isThisWeek: boolean, pattern: "rise" | "steady" | "spike" | "dip") {
  const factor = isThisWeek ? 1 : 0.82;
  const multipliers: Record<string, (i: number) => number> = {
    rise: (i) => 0.6 + i * 0.08,
    steady: (i) => 0.85 + Math.sin(i * 1.3) * 0.05,
    spike: (i) => {
      if (i === 3 || i === 5) return 1.0;
      return 0.6 + Math.sin(i * 0.5) * 0.1;
    },
    dip: (i) => {
      if (i === 2 || i === 4) return 0.55;
      return 0.75 + Math.sin(i * 0.7) * 0.08;
    },
  };
  const fn = multipliers[pattern];
  return DAYS.map((day, i) => ({
    day,
    value: Math.round(base * factor * fn(i)),
  }));
}

const patterns: Array<"rise" | "steady" | "spike" | "dip"> = [
  "rise",
  "steady",
  "spike",
  "dip",
];

const baseValues = [25000, 5600, 250000, 5500];

export default function CustomerChart({
  activeTab,
  onTabChange,
}: {
  activeTab: string;
  onTabChange: (tab: string) => void;
}) {
  const [activeStatIndex, setActiveStatIndex] = useState(0);
  const isThisWeek = activeTab === "This week";
  const chartData = generateData(
    baseValues[activeStatIndex],
    isThisWeek,
    patterns[activeStatIndex]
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
        <Typography sx={{ fontSize: "18px", fontWeight: 700, color: "var(--text-primary)" }}>
          Customer Overview
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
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
                onClick={() => onTabChange(tab)}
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
          <MoreActionIcon />
        </Box>
      </Box>

      {/* 4 stat boxes */}
      <CustomerStatsRow
        week={activeTab}
        activeIndex={activeStatIndex}
        onStatClick={setActiveStatIndex}
      />

      {/* Chart */}
      <ResponsiveContainer width="100%" height={260}>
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
            type="linear"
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
