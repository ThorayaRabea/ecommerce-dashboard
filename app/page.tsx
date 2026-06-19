"use client";
import { useEffect, useMemo } from "react";
import { Grid, Box } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "./lib/store";
import { fetchProducts } from "./lib/productsSlice";
import { fetchUsers } from "./lib/userSlice";
import StatsCard from "./_components/StatsCard";
import StatsPendingCard from "./_components/StatsPendingCard";
import ChartSection from "./_components/ChartSection";
import UsersCard from "./_components/UsersCard";
import TransactionTable from "./_components/TransactionTable";
import TopProducts from "./_components/TopProducts";
import BestSellingTable from "./_components/BestSellingTable";
import AddNewProduct from "./_components/AddNewProduct";

export default function Home() {
  const dispatch = useDispatch<AppDispatch>();
  const { items, total } = useSelector((s: RootState) => s.products);

  const stats = useMemo(() => {
    const totalSales = items.reduce((sum, p) => sum + p.price * p.stock, 0);
    const totalOrders = total;
    const stockProducts = items.filter((p) => p.stock > 0).length;
    const outOfStock = items.filter((p) => p.stock === 0).length;
    const revenue = totalSales;
    return { totalSales, totalOrders, stockProducts, outOfStock, revenue };
  }, [items, total]);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchUsers());
  }, [dispatch]);
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: { xs: 1.5, sm: 2 },
        width: "100%",
      }}
    >
      {/* Row 1: Stats Cards */}
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
          <StatsCard
            title="Total Sales"
            period="All time"
            amount={`$${(stats.totalSales / 1000).toFixed(1)}K`}
            label="Revenue"
            percentage="-"
            previous="-"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
          <StatsCard
            title="Total Orders"
            period="All time"
            amount={stats.totalOrders.toLocaleString()}
            label="Orders"
            percentage="-"
            previous="-"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 12, lg: 4 }}>
          <StatsPendingCard />
        </Grid>
      </Grid>

      {/* Row 2: Chart + Users Card */}
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 8 }}>
          <ChartSection
            stats={{
              totalProducts: items.length,
              stockProducts: stats.stockProducts,
              outOfStock: stats.outOfStock,
              revenue: stats.revenue,
            }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <UsersCard />
        </Grid>
      </Grid>

      {/* Row 3: Transaction + Top Products */}
      <Grid container spacing={2} columns={24}>
        <Grid size={{ xs: 24, md: 24, lg: 17 }}>
          <TransactionTable />
        </Grid>
        <Grid size={{ xs: 24, md: 24, lg: 7 }}>
          <TopProducts />
        </Grid>
      </Grid>

      {/* Row 4: Best Selling + Add New Product */}
      <Grid container spacing={2} columns={24}>
        <Grid size={{ xs: 24, md: 14 }}>
          <BestSellingTable />
        </Grid>
        <Grid size={{ xs: 24, md: 10 }}>
          <AddNewProduct />
        </Grid>
      </Grid>
    </Box>
  );
}
