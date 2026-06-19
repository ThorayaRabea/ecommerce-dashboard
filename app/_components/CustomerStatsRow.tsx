"use client";
import { Box, Typography } from "@mui/material";

const thisWeek = [
  { label: "Active Customers", value: "25K" },
  { label: "Repeat Customers", value: "5.6K" },
  { label: "Shop Visitor", value: "250K" },
  { label: "Conversion Rate", value: "5.5%" },
];

const lastWeek = [
  { label: "Active Customers", value: "22K" },
  { label: "Repeat Customers", value: "4.8K" },
  { label: "Shop Visitor", value: "230K" },
  { label: "Conversion Rate", value: "4.9%" },
];

export default function CustomerStatsRow({
  week,
  activeIndex,
  onStatClick,
}: {
  week: string;
  activeIndex: number;
  onStatClick: (index: number) => void;
}) {
  const items = week === "This week" ? thisWeek : lastWeek;
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "repeat(2, 1fr)",
          sm: "repeat(4, 1fr)",
        },
        gap: 1.5,
      }}
    >
      {items.map((item, index) => (
        <Box
          key={item.label}
          onClick={() => onStatClick(index)}
          sx={{
            borderRadius: "8px",
            p: 1.5,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 0.5,
            cursor: "pointer",
            borderBottom: activeIndex === index ? "3px solid #4EA674" : "3px solid transparent",
            boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.08)",
          }}
        >
          <Typography
            sx={{ fontSize: "20px", fontWeight: 700, color: "var(--text-primary)" }}
          >
            {item.value}
          </Typography>
          <Typography sx={{ fontSize: "11px", color: "var(--text-secondary)", textAlign: "center" }}>
            {item.label}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}
