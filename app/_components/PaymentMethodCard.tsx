"use client";

import { Box, Typography, Button, Paper, IconButton } from "@mui/material";
import { MoreVertical, PlusCircle } from "lucide-react";

export default function PaymentMethodCard() {
  return (
    <Paper
      elevation={0}
      sx={{
        border: "1px solid #E5E7EB",
        borderRadius: "8px",
        p: 1.5,
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.2)",
        "&:hover": { boxShadow: "0px 2px 8px rgba(0,0,0,0.15)" },
      }}
    >
      {/* Header */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.5 }}>
        <Typography sx={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>
          Payment Method
        </Typography>
        <IconButton size="small">
          <MoreVertical size={16} />
        </IconButton>
      </Box>

      {/* Card + Stats side by side */}
      <Box sx={{ display: "flex", gap: 1.5, alignItems: "center", flex: 1 }}>

        {/* Credit Card Visual */}
        <Box
          sx={{
            position: "relative",
            width: 160,
            minWidth: 160,
            height: 100,
            borderRadius: "12px",
            overflow: "hidden",
            background: "#1a8560",
          }}
        >
          {/* SVG X-shape gradient overlay */}
          <Box
            component="svg"
            viewBox="0 0 160 100"
            preserveAspectRatio="none"
            sx={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            <defs>
              <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3dbf85" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#1a7a5a" stopOpacity="0.3" />
              </linearGradient>
              <linearGradient id="g2" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5dd4a0" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#0d5c40" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <rect width="160" height="100" fill="#1a8560" />
            <polygon points="-20,0 70,0 130,100 40,100" fill="url(#g1)" />
            <polygon points="60,0 180,0 180,100 120,100" fill="url(#g2)" opacity="0.7" />
            <polygon points="40,0 90,0 70,100 20,100" fill="rgba(100,220,160,0.15)" />
          </Box>

          {/* Card Content */}
          <Box
            sx={{
              position: "relative",
              zIndex: 2,
              p: "12px 14px",
              height: "100%",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            {/* Top row: logo + toggle */}
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Typography sx={{ fontSize: "12px", fontWeight: 700, color: "#fff", letterSpacing: 0.5 }}>
                Finaci
              </Typography>
              {/* Toggle */}
              <Box
                sx={{
                  background: "rgba(255,255,255,0.3)",
                  borderRadius: "50px",
                  width: 32,
                  height: 18,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  px: "3px",
                  cursor: "pointer",
                }}
              >
                <Box
                  sx={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    background: "#fff",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
                  }}
                />
              </Box>
            </Box>

            {/* Card Number */}
            <Typography sx={{ fontSize: "13px", letterSpacing: 2, color: "rgba(255,255,255,0.85)" }}>
              **** **** **** 2345
            </Typography>

            {/* Card Footer */}
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
              <Box>
                <Typography
                  sx={{ fontSize: "8px", color: "rgba(255,255,255,0.55)", mb: 0.25, letterSpacing: 0.3 }}
                >
                  Card Holder Name
                </Typography>
                <Typography sx={{ fontSize: "11px", fontWeight: 600, color: "#fff" }}>
                  Noman Manzoor
                </Typography>
              </Box>
              <Box sx={{ textAlign: "right" }}>
                <Typography
                  sx={{ fontSize: "8px", color: "rgba(255,255,255,0.55)", mb: 0.25, letterSpacing: 0.3 }}
                >
                  Expiry Date
                </Typography>
                <Typography sx={{ fontSize: "11px", fontWeight: 600, color: "#fff" }}>
                  02/30
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Stats */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.75, flex: 1 }}>
          <Box sx={{ display: "flex", gap: 0.5, alignItems: "center" }}>
            <Typography sx={{ fontSize: "13px", color: "var(--text-secondary)" }}>Status:</Typography>
            <Typography sx={{ fontSize: "13px", fontWeight: 600, color: "#21C45D" }}>Active</Typography>
          </Box>
          <Box sx={{ display: "flex", gap: 0.5, alignItems: "center" }}>
            <Typography sx={{ fontSize: "13px", color: "var(--text-secondary)" }}>Transactions:</Typography>
            <Typography sx={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)" }}>1,250</Typography>
          </Box>
          <Box sx={{ display: "flex", gap: 0.5, alignItems: "center" }}>
            <Typography sx={{ fontSize: "13px", color: "var(--text-secondary)" }}>Revenue:</Typography>
            <Typography sx={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)" }}>$50,000</Typography>
          </Box>
          <Typography
            sx={{ fontSize: "13px", color: "#6467F2", mt: 0.5, cursor: "pointer", "&:hover": { textDecoration: "underline" } }}
          >
            View Transactions
          </Typography>
        </Box>
      </Box>

      {/* Action Buttons */}
      <Box sx={{ display: "flex", gap: 1, mt: "auto", pt: 2 }}>
        <Button
          fullWidth
          variant="outlined"
          startIcon={<PlusCircle size={16} />}
          sx={{
            borderColor: "var(--border)",
            color: "var(--text-primary)",
            fontSize: "13px",
            borderRadius: "8px",
            textTransform: "none",
            "&:hover": { borderColor: "#4EA674", color: "#4EA674", background: "#EAF8E7" },
          }}
        >
          Add Card
        </Button>
        <Button
          variant="outlined"
          sx={{
            borderColor: "#EF4343",
            color: "#EF4343",
            fontSize: "13px",
            borderRadius: "8px",
            textTransform: "none",
            px: 2.5,
            background: "rgba(239,67,67,0.06)",
            "&:hover": { background: "rgba(239,67,67,0.12)", borderColor: "#EF4343" },
          }}
        >
          Deactivate
        </Button>
      </Box>
    </Paper>
  );
}