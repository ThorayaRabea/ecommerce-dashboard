import { Box, Typography, Button, Divider } from "@mui/material";
import { useSelector } from "react-redux";
import type { RootState } from "../lib/store";
import { ThreeDotsIcon, ArrowDownIcon } from "./icons";

export default function StatsPendingCard() {
  const { items, loading: productsLoading } = useSelector((s: RootState) => s.products);
  const { total: totalUsers, loading: usersLoading } = useSelector((s: RootState) => s.users);

  const pendingCount = items.filter((p) => p.stock > 0 && p.stock <= 50).length;
  const canceledCount = items.filter((p) => p.stock === 0).length;
  const totalItems = items.length || 1;
  const percentage = ((canceledCount / totalItems) * 100).toFixed(1);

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
            Pending & Canceled
          </Typography>
          <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)" }}>
            Last 7 days
          </Typography>
        </Box>
        <ThreeDotsIcon />
      </Box>

      {/* Two Columns */}
      <Box sx={{ display: "flex", gap: { xs: 2, sm: 3 }, flexWrap: { xs: "wrap", sm: "nowrap" } }}>
        {/* Pending */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
          <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)" }}>
            Pending
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <Typography
              sx={{ fontSize: "24px", fontWeight: 700, color: "var(--text-primary)" }}
            >
              {productsLoading ? "…" : pendingCount}
            </Typography>
            <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)" }}>
              {usersLoading ? "…" : `user ${totalUsers.toLocaleString()}`}
            </Typography>
          </Box>
        </Box>

        {/* Divider */}
        <Divider orientation="vertical" flexItem />

        {/* Canceled */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
          <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)" }}>
            Canceled
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <Typography
              sx={{ fontSize: "24px", fontWeight: 700, color: "#EF4343" }}
            >
              {productsLoading ? "…" : canceledCount}
            </Typography>
            <ArrowDownIcon />
            <Typography
              sx={{ fontSize: "12px", fontWeight: 600, color: "#F87272" }}
            >
              {productsLoading ? "…" : `${percentage}%`}
            </Typography>
          </Box>
        </Box>
      </Box>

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
