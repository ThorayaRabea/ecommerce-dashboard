"use client";
import { useEffect, useMemo } from "react";
import { Box, Grid, Typography, Button } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../lib/store";
import { fetchProducts, fetchCategories } from "../lib/productsSlice";
import { MoreActionIcon, AddNewIcon } from "../_components/icons";
import Link from "next/link";
import CategoryCard from "../_components/CategoryCard";
import CategoryTable from "../_components/CategoryTable";

const categoryIcons: Record<string, string> = {
  beauty: "/home.png",
  fragrances: "/fashion.png",
  furniture: "/home.png",
  groceries: "/bag.png",
  "home-decoration": "/home.png",
  "kitchen-accessories": "/home.png",
  laptops: "/electronic.png",
  "mens-shirts": "/fashion.png",
  "mens-shoes": "/shoes.png",
  "mens-watches": "/mobile.png",
  "mobile-accessories": "/mobile.png",
  motorcycle: "/electronic.png",
  "skin-care": "/fashion.png",
  smartphones: "/mobile.png",
  "sports-accessories": "/shoes.png",
  sunglasses: "/fashion.png",
  tablets: "/mobile.png",
  tops: "/fashion.png",
  vehicle: "/electronic.png",
  "womens-bags": "/bag.png",
  "womens-dresses": "/fashion.png",
  "womens-jewellery": "/fashion.png",
  "womens-shoes": "/shoes.png",
  "womens-watches": "/mobile.png",
};

export default function CategoriesPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { items, categories } = useSelector((s: RootState) => s.products);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  const categoryStats = useMemo(() => {
    const countMap = new Map<string, number>();
    items.forEach((p) => {
      countMap.set(p.category, (countMap.get(p.category) ?? 0) + 1);
    });
    return categories
      .map((cat) => ({
        icon: categoryIcons[cat.slug] || "/electronic.png",
        label: cat.name,
        slug: cat.slug,
        count: `${countMap.get(cat.slug) ?? 0} Products`,
      }))
      .sort((a, b) => {
        const aCount = parseInt(a.count);
        const bCount = parseInt(b.count);
        return bCount - aCount;
      })
      .slice(0, 8);
  }, [items, categories]);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5, width: "100%" }}>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1.5 }}>
        <Typography sx={{ fontSize: "22px", fontWeight: 700, color: "var(--text-primary)" }}>
          Discover
        </Typography>
        <Box sx={{ display: "flex", gap: 1.5 }}>
          <Button
            component={Link}
            href="/products/add"
            variant="contained"
            startIcon={<AddNewIcon />}
            sx={{
              bgcolor: "#4EA674",
              borderRadius: "8px",
              fontSize: "12px",
              "&:hover": { bgcolor: "#3d8f63" },
            }}
          >
            Add New
          </Button>
          <Button
            variant="outlined"
            endIcon={<MoreActionIcon />}
            sx={{
              borderRadius: "8px",
              fontSize: "12px",
              color: "var(--text-secondary)",
              borderColor: "var(--border)",
            }}
          >
            More Action
          </Button>
        </Box>
      </Box>

      <Box sx={{ display: "flex", gap: 2 }}>
        <Box sx={{ flex: 1 }}>
          <Grid container spacing={2}>
            {categoryStats.slice(0, 8).map((cat) => (
              <Grid key={cat.label} size={{ xs: 12, sm: 6, lg: 3 }}>
                <CategoryCard data={cat} />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>

      <CategoryTable />
    </Box>
  );
}
