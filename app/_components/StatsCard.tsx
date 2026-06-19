import { Box, Typography, Button } from "@mui/material";
import { ThreeDotsIcon, ArrowUpIcon } from "./icons";

interface StatsCardProps {
  title: string;
  period: string;
  amount: string;
  label: string;
  percentage: string;
  previous: string;
}

export default function StatsCard({
  title,
  period,
  amount,
  label,
  percentage,
  previous,
}: StatsCardProps) {
  return (
    <Box
      sx={{
        bgcolor: "var(--bg-paper)",
        p: 2.5,
        display: "flex",
        flexDirection: "column",
        gap: 1.5,
        borderRadius: "8px",
        boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.2)",
        width: "100%",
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
        <Box>
          <Typography
            sx={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}
          >
            {title}
          </Typography>
          <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)" }}>
            {period}
          </Typography>
        </Box>
        <ThreeDotsIcon />
      </Box>

      {/* Amount Row */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Typography
          sx={{ fontSize: "24px", fontWeight: 700, color: "var(--text-primary)" }}
        >
          {amount}
        </Typography>
        <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)" }}>
          {label}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <ArrowUpIcon />
          <Typography
            sx={{ fontSize: "12px", fontWeight: 600, color: "#1EB564" }}
          >
            {percentage}
          </Typography>
        </Box>
      </Box>

      {/* Previous Row */}
      <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)" }}>
        Previous 7days <span style={{ color: "#1EB564" }}>({previous})</span>
      </Typography>

      {/* Details Button */}
      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Button
          variant="outlined"
          sx={{
            fontSize: "12px",
            borderRadius: "50px",
            borderColor: "#6467F2",
            color: "#6467F2",
            py: 0.5,
            px: 2,
            "&:hover": { bgcolor: "var(--bg-hover)" },
          }}
        >
          Details
        </Button>
      </Box>
    </Box>
  );
}
