"use client";
import { useEffect, useMemo } from "react";
import { Box, Grid, Typography, Button } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../lib/store";
import { fetchProducts } from "../lib/productsSlice";
import OrderStatsCard from "../_components/OrderStatsCard";
import OrderTable from "../_components/OrderTable";
import { MoreActionIcon, AddNewIcon } from "../_components/icons";
import Link from "next/link";
import type { OrderStatsCardData } from "@/interfaces/home";

export default function OrderManagementPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { items } = useSelector((s: RootState) => s.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const statsCards: OrderStatsCardData[] = useMemo(() => {
    const totalOrders = items.length;
    const totalRevenue = items.reduce((s, p) => s + p.price * p.stock, 0);
    const delivered = items.filter((p) => p.rating >= 4).length;
    const cancelled = items.filter((p) => p.stock === 0).length;

    return [
      { title: "Total Orders", value: totalOrders.toLocaleString(), change: "+8.2%", isPositive: true, subtitle: "All time" },
      { title: "Total Revenue", value: `$${(totalRevenue / 1000).toFixed(1)}K`, change: "+12.5%", isPositive: true, subtitle: "All time" },
      { title: "Completed Orders", value: delivered.toLocaleString(), change: "+3.2%", isPositive: true, subtitle: "All time" },
      { title: "Cancelled Orders", value: cancelled.toLocaleString(), change: "-1.5%", isPositive: false, subtitle: "All time" },
    ];
  }, [items]);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5, width: "100%" }}>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1.5 }}>
        <Typography sx={{ fontSize: "22px", fontWeight: 700, color: "var(--text-primary)" }}>
          Order List
        </Typography>
        <Box sx={{ display: "flex", gap: 1.5 }}>
          <Button
            component={Link}
            href="/products/add"
            variant="contained"
            startIcon={<AddNewIcon />}
            sx={{ bgcolor: "#4EA674", borderRadius: "8px", fontSize: "12px", "&:hover": { bgcolor: "#3d8f63" } }}
          >
            Add Order
          </Button>
          <Button
            variant="outlined"
            endIcon={<MoreActionIcon />}
            sx={{ borderRadius: "8px", fontSize: "12px", color: "var(--text-secondary)", borderColor: "var(--border)" }}
          >
            More Action
          </Button>
        </Box>
      </Box>

      <Grid container spacing={2}>
        {statsCards.map((card) => (
          <Grid key={card.title} size={{ xs: 12, sm: 6, lg: 3 }}>
            <OrderStatsCard data={card} />
          </Grid>
        ))}
      </Grid>

      <OrderTable />
    </Box>
  );
}
