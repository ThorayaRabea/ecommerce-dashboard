"use client";

import { useEffect, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Box, Typography, Button, Chip, Divider, Grid, Paper, CircularProgress,
} from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../../lib/store";
import { fetchProducts } from "../../lib/productsSlice";
import { fetchUsers } from "../../lib/userSlice";
import { deriveTransactions } from "../../_components/TransactionTable";
import type { Transaction } from "../../_components/TransactionTable";
import { ArrowBack, CheckCircle, Cancel, Schedule } from "@mui/icons-material";

const statusIcon: Record<Transaction["status"], React.ReactNode> = {
  Completed: <CheckCircle sx={{ fontSize: 48, color: "#21C45D" }} />,
  Pending: <Schedule sx={{ fontSize: 48, color: "#F59F0A" }} />,
  Cancelled: <Cancel sx={{ fontSize: 48, color: "#EF4343" }} />,
};

const statusBg: Record<Transaction["status"], string> = {
  Completed: "#E8F9EE",
  Pending: "#FFF3E0",
  Cancelled: "#FFEBEE",
};

export default function TransactionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading: productsLoading } = useSelector((s: RootState) => s.products);
  const { users, loading: usersLoading } = useSelector((s: RootState) => s.users);

  useEffect(() => {
    if (!items.length) dispatch(fetchProducts());
    if (!users.length) dispatch(fetchUsers());
  }, [dispatch, items.length, users.length]);

  const allTransactions = useMemo(() => deriveTransactions(items, users), [items, users]);
  const txn = allTransactions.find((t) => t.id === decodeURIComponent(id));

  if (productsLoading || usersLoading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", p: 6, minHeight: 300 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!txn) {
    return (
      <Box sx={{ p: 6, textAlign: "center" }}>
        <Typography sx={{ fontSize: "18px", color: "#EF4343", fontWeight: 600 }}>
          Transaction not found
        </Typography>
        <Button onClick={() => router.back()} sx={{ mt: 2, color: "#4EA674" }}>
          Go back
        </Button>
      </Box>
    );
  }

  const labelWidth = 120;

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3, width: "100%", maxWidth: 900, mx: "auto", py: 3 }}>
      {/* Back */}
      <Button
        startIcon={<ArrowBack />}
        onClick={() => router.back()}
        sx={{ alignSelf: "flex-start", color: "var(--text-secondary)", fontSize: "14px" }}
      >
        Back
      </Button>

      {/* Title */}
      <Typography sx={{ fontSize: "24px", fontWeight: 700, color: "var(--text-primary)" }}>
        Transaction Details
      </Typography>

      {/* Status Banner */}
      <Paper
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2.5,
          p: 3,
          borderRadius: "14px",
          bgcolor: statusBg[txn.status],
          boxShadow: "0px 1px 4px rgba(0,0,0,0.06)",
        }}
      >
        {statusIcon[txn.status]}
        <Box>
          <Typography sx={{ fontSize: "18px", fontWeight: 700, color: "var(--text-primary)" }}>
            {txn.status}
          </Typography>
          <Typography sx={{ fontSize: "13px", color: "var(--text-secondary)" }}>
            Transaction {txn.id} — {txn.date}
          </Typography>
        </Box>
        <Box sx={{ ml: "auto", textAlign: "right" }}>
          <Typography sx={{ fontSize: "26px", fontWeight: 700, color: "var(--text-primary)" }}>
            ${txn.total.toFixed(2)}
          </Typography>
          <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)" }}>Total amount</Typography>
        </Box>
      </Paper>

      {/* Details Card */}
      <Paper sx={{ borderRadius: "14px", boxShadow: "0px 1px 4px rgba(0,0,0,0.06)", overflow: "hidden" }}>
        <Box sx={{ px: 3, py: 2, bgcolor: "var(--bg-hover)", borderBottom: "1px solid #E5E7EB" }}>
          <Typography sx={{ fontSize: "15px", fontWeight: 600, color: "var(--text-primary)" }}>
            Transaction Information
          </Typography>
        </Box>
        <Box sx={{ p: 3 }}>
          <Grid container spacing={2}>
            {([
              ["Transaction ID", txn.id],
              ["Customer Name", txn.customer],
              ["Date", txn.date],
              ["Payment Method", txn.method],
              ["Amount", `$${txn.total.toFixed(2)}`],
              ["Status", txn.status],
            ] as const).map(([label, value]) => (
              <Grid key={label} size={{ xs: 12, sm: 6 }}>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 0.25 }}>
                  <Typography sx={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: 500 }}>{label}</Typography>
                  <Typography sx={{ fontSize: "15px", color: "var(--text-primary)", fontWeight: 600 }}>
                    {label === "Status" ? (
                      <Chip
                        label={value}
                        size="small"
                        sx={{
                          fontWeight: 600,
                          fontSize: "12px",
                          color: txn.status === "Completed" ? "#21C45D" : txn.status === "Pending" ? "#F59F0A" : "#EF4343",
                          bgcolor: `${txn.status === "Completed" ? "#21C45D" : txn.status === "Pending" ? "#F59F0A" : "#EF4343"}1A`,
                        }}
                      />
                    ) : (
                      value
                    )}
                  </Typography>
                </Box>
                <Divider sx={{ mt: 1.5 }} />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Paper>

      {/* Summary Card */}
      <Paper sx={{ borderRadius: "14px", boxShadow: "0px 1px 4px rgba(0,0,0,0.06)", overflow: "hidden" }}>
        <Box sx={{ px: 3, py: 2, bgcolor: "var(--bg-hover)", borderBottom: "1px solid #E5E7EB" }}>
          <Typography sx={{ fontSize: "15px", fontWeight: 600, color: "var(--text-primary)" }}>
            Summary
          </Typography>
        </Box>
        <Box sx={{ p: 3 }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography sx={{ fontSize: "14px", color: "var(--text-secondary)" }}>Subtotal</Typography>
              <Typography sx={{ fontSize: "14px", color: "var(--text-primary)", fontWeight: 600 }}>
                ${(txn.total * 0.85).toFixed(2)}
              </Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography sx={{ fontSize: "14px", color: "var(--text-secondary)" }}>Tax (10%)</Typography>
              <Typography sx={{ fontSize: "14px", color: "var(--text-primary)", fontWeight: 600 }}>
                ${(txn.total * 0.1).toFixed(2)}
              </Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography sx={{ fontSize: "14px", color: "var(--text-secondary)" }}>Shipping</Typography>
              <Typography sx={{ fontSize: "14px", color: "#21C45D", fontWeight: 600 }}>Free</Typography>
            </Box>
            <Divider />
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography sx={{ fontSize: "16px", color: "var(--text-primary)", fontWeight: 700 }}>Total</Typography>
              <Typography sx={{ fontSize: "16px", color: "var(--text-primary)", fontWeight: 700 }}>
                ${txn.total.toFixed(2)}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Paper>

      {/* Actions */}
      <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1.5 }}>
        <Button
          variant="outlined"
          onClick={() => router.back()}
          sx={{ borderRadius: "8px", color: "var(--text-secondary)", borderColor: "var(--border)" }}
        >
          Back to List
        </Button>
        <Button
          variant="contained"
          sx={{ borderRadius: "8px", bgcolor: "#4EA674", "&:hover": { bgcolor: "#3d8f63" } }}
        >
          Download Receipt
        </Button>
      </Box>
    </Box>
  );
}
