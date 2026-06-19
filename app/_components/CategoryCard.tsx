"use client";
import { Box, Typography } from "@mui/material";
import Link from "next/link";

interface CategoryCardData {
  icon: string;
  label: string;
  count: string;
  slug: string;
}

export default function CategoryCard({ data }: { data: CategoryCardData }) {
  return (
    <Box
      component={Link}
      href={`/category/${data.slug}`}
      sx={{
        bgcolor: "var(--bg-paper)",
        borderRadius: "8px",
        boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.2)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        px: 2.5,
        py: 2,
        cursor: "pointer",
        textDecoration: "none",
        "&:hover": { boxShadow: "0px 2px 8px rgba(0,0,0,0.15)" },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <img src={data.icon} alt={data.label} style={{ width: 40, height: 40, borderRadius: "8px", objectFit: "cover" }} />
        <Box>
          <Typography sx={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>
            {data.label}
          </Typography>
          <Typography sx={{ fontSize: "12px", color: "var(--text-muted)" }}>
            {data.count}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
