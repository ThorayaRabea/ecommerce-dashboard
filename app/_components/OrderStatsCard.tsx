"use client";
import { Box, Typography } from "@mui/material";
import { ArrowUpIcon, ArrowDownIcon, MoreActionIcon } from "./icons";
import type { OrderStatsCardData } from "@/interfaces/home";

export default function OrderStatsCard({ data }: { data: OrderStatsCardData }) {
  return (
    <Box
      sx={{
        bgcolor: "var(--bg-paper)",
        p: 2,
        display: "flex",
        flexDirection: "column",
        gap: 1,
        borderRadius: "8px",
        boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.2)",
        width: "100%",
        height: "100%",
      }}
    >
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 0.5 }}>
        <Typography sx={{ fontSize: "14px", fontWeight: 600,           color: "var(--text-primary)" }}>
          {data.title}
        </Typography>
        <MoreActionIcon />
      </Box>

      <Box sx={{ display: "flex", alignItems: "baseline", gap: 1.5 }}>
        <Typography
          sx={{ fontSize: "24px", fontWeight: 700, color: "var(--text-primary)" }}
        >
          {data.value}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          {data.isPositive ? <ArrowUpIcon /> : <ArrowDownIcon />}
          <Typography
            sx={{
              fontSize: "13px",
              fontWeight: 600,
              color: data.isPositive ? "#1EB564" : "#F87272",
            }}
          >
            {data.change}
          </Typography>
        </Box>
      </Box>

      <Typography sx={{ fontSize: "12px", color: "var(--text-muted)" }}>
        {data.subtitle}
      </Typography>
    </Box>
  );
}
