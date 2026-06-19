"use client";
import { useEffect, useMemo } from "react";
import { Box, Grid, Typography, Button } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../lib/store";
import { fetchProducts } from "../lib/productsSlice";
import { fetchUsers } from "../lib/userSlice";
import OrderStatsCard from "../_components/OrderStatsCard";
import PaymentMethodCard from "../_components/PaymentMethodCard";
import TransactionTable from "../_components/TransactionTable";
import { MoreActionIcon, AddNewIcon } from "../_components/icons";
import Link from "next/link";
import type { OrderStatsCardData } from "@/interfaces/home";

export default function TransactionPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { items } = useSelector((s: RootState) => s.products);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchUsers());
  }, [dispatch]);

  const statsCards: OrderStatsCardData[] = useMemo(() => {
    const total = items.length;
    const success = items.filter((p) => p.rating >= 3).length;
    const pending = items.filter((p) => p.rating >= 2 && p.rating < 3).length;
    const cancelled = items.filter((p) => p.stock === 0).length;

    return [
      { title: "Total Transaction", value: total.toLocaleString(), change: "+12.5%", isPositive: true, subtitle: "All time" },
      { title: "Success Transaction", value: success.toLocaleString(), change: "+14.2%", isPositive: true, subtitle: "All time" },
      { title: "Pending Transaction", value: pending.toLocaleString(), change: "-2.1%", isPositive: false, subtitle: "All time" },
      { title: "Cancelled Transaction", value: cancelled.toLocaleString(), change: "-5.8%", isPositive: false, subtitle: "All time" },
    ];
  }, [items]);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5, width: "100%" }}>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1.5 }}>
        <Typography sx={{ fontSize: "22px", fontWeight: 700, color: "var(--text-primary)" }}>Transaction</Typography>
        <Box sx={{ display: "flex", gap: 1.5 }}>
          <Button component={Link} href="/products/add" variant="contained" startIcon={<AddNewIcon />} sx={{ bgcolor: "#4EA674", borderRadius: "8px", fontSize: "12px", "&:hover": { bgcolor: "#3d8f63" } }}>Add New</Button>
          <Button variant="outlined" endIcon={<MoreActionIcon />} sx={{ borderRadius: "8px", fontSize: "12px", color: "var(--text-secondary)", borderColor: "var(--border)" }}>More Action</Button>
        </Box>
      </Box>

      <Box sx={{ display: "flex", gap: 2 }}>
        <Box sx={{ width: "55%", minWidth: 0 }}>
          <Grid container spacing={2}>
            {statsCards.map((card) => (
              <Grid key={card.title} size={{ xs: 12, sm: 6 }}>
                <OrderStatsCard data={card} />
              </Grid>
            ))}
          </Grid>
        </Box>
        <Box sx={{ width: "45%", minWidth: 0, display: "flex" }}>
          <PaymentMethodCard />
        </Box>
      </Box>

      <TransactionTable />
    </Box>
  );
}
