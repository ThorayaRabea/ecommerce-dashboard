"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Box, Typography, Grid, CircularProgress, Rating, Button,
  InputBase, Chip,
} from "@mui/material";
import { Search, ShoppingCart } from "lucide-react";
import type { RootState, AppDispatch } from "../lib/store";
import {
  fetchProducts,
  fetchCategoryList,
  fetchProductsByCategory,
} from "../lib/productsSlice";
import type { Product } from "@/interfaces/home";

function ShopCard({ product }: { product: Product }) {
  return (
    <Box
      sx={{
        bgcolor: "var(--bg-paper)",
        borderRadius: "12px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.2)",
        transition: "box-shadow 0.25s, transform 0.25s",
        "&:hover": {
          boxShadow: "0px 8px 25px rgba(0,0,0,0.15)",
          transform: "translateY(-4px)",
        },
      }}
    >
      <Box
        sx={{
          width: "100%",
          aspectRatio: "1 / 1",
          bgcolor: "#FAFAFA",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 3,
          position: "relative",
        }}
      >
        {product.discountPercentage > 0 && (
          <Chip
            label={`-${product.discountPercentage.toFixed(0)}%`}
            size="small"
            sx={{
              position: "absolute",
              top: 10,
              left: 10,
              bgcolor: "#EF4343",
              color: "white",
              fontWeight: 700,
              fontSize: "10px",
              height: 20,
            }}
          />
        )}
        <img
          src={product.thumbnail || ""}
          alt={product.title}
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </Box>
      <Box sx={{ p: 2, display: "flex", flexDirection: "column", gap: 1, flex: 1 }}>
        <Typography sx={{ fontSize: "11px", color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: 0.5 }}>
          {product.category}
        </Typography>
        <Typography
          sx={{
            fontSize: "15px",
            fontWeight: 600,
            color: "var(--text-primary)",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {product.title}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Rating value={product.rating} precision={0.1} readOnly size="small" />
          <Typography sx={{ fontSize: "11px", color: "var(--text-muted)" }}>
            ({product.rating.toFixed(1)})
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: "auto" }}>
          <Typography sx={{ fontSize: "20px", fontWeight: 700, color: "#4EA674" }}>
            ${product.price.toFixed(2)}
          </Typography>
          {product.discountPercentage > 0 && (
            <Typography sx={{ fontSize: "12px", color: "var(--text-muted)", textDecoration: "line-through" }}>
              ${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}
            </Typography>
          )}
        </Box>
        <Button
          variant="contained"
          fullWidth
          startIcon={<ShoppingCart size={16} />}
          sx={{
            bgcolor: "#4EA674",
            borderRadius: "8px",
            textTransform: "none",
            fontWeight: 600,
            fontSize: "13px",
            mt: 1,
            "&:hover": { bgcolor: "#3d8f5d" },
          }}
          onClick={() => alert(`Added "${product.title}" to cart!`)}
        >
          Add to Cart
        </Button>
      </Box>
    </Box>
  );
}

export default function ShopPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { items, productsLoaded, loading, categoryList, categoryProducts, categoryProductsLoading } =
    useSelector((s: RootState) => s.products);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("");

  useEffect(() => {
    if (!productsLoaded) dispatch(fetchProducts());
    if (categoryList.length === 0) dispatch(fetchCategoryList());
  }, [dispatch, productsLoaded, categoryList.length]);

  const filteredItems = (() => {
    let source = items;
    if (activeCategory) {
      source = categoryProducts;
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      source = source.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    return source;
  })();

  const handleCategoryClick = (cat: string) => {
    if (cat === activeCategory) {
      setActiveCategory("");
      return;
    }
    setActiveCategory(cat);
    dispatch(fetchProductsByCategory(cat));
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#F5F5F5",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          bgcolor: "var(--bg-paper)",
          borderBottom: "1px solid #E5E7EB",
          px: { xs: 2, md: 6 },
          py: 2,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Typography sx={{ fontSize: "24px", fontWeight: 800, color: "var(--text-primary)", letterSpacing: -0.5 }}>
            <span style={{ color: "#4EA674" }}>Deal</span>port
          </Typography>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              bgcolor: "#F5F5F5",
              borderRadius: "50px",
              px: 2,
              py: 1,
              width: { xs: "100%", sm: 320 },
            }}
          >
            <Search size={18} color="var(--text-secondary)" />
            <InputBase
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{ fontSize: "14px", color: "var(--text-primary)", flex: 1 }}
            />
          </Box>
        </Box>
      </Box>

      {/* Category Tabs */}
      <Box
        sx={{
          bgcolor: "var(--bg-paper)",
          borderBottom: "1px solid #E5E7EB",
          px: { xs: 2, md: 6 },
          py: 1.5,
          overflowX: "auto",
          display: "flex",
          gap: 1,
          "&::-webkit-scrollbar": { height: 4 },
          "&::-webkit-scrollbar-thumb": { bgcolor: "var(--border)", borderRadius: 4 },
        }}
      >
        <Box
          onClick={() => setActiveCategory("")}
          sx={{
            px: 2,
            py: 0.75,
            borderRadius: "50px",
            cursor: "pointer",
            fontSize: "13px",
            fontWeight: 600,
            whiteSpace: "nowrap",
            bgcolor: !activeCategory ? "#4EA674" : "#F5F5F5",
            color: !activeCategory ? "white" : "var(--text-secondary)",
            transition: "all 0.2s",
            "&:hover": {
              bgcolor: !activeCategory ? "#4EA674" : "#EEEEEE",
            },
          }}
        >
          All
        </Box>
        {categoryList.map((cat) => (
          <Box
            key={cat}
            onClick={() => handleCategoryClick(cat)}
            sx={{
              px: 2,
              py: 0.75,
              borderRadius: "50px",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: 600,
              whiteSpace: "nowrap",
              bgcolor: activeCategory === cat ? "#4EA674" : "#F5F5F5",
              color: activeCategory === cat ? "white" : "var(--text-secondary)",
              transition: "all 0.2s",
              "&:hover": {
                bgcolor: activeCategory === cat ? "#4EA674" : "#EEEEEE",
              },
            }}
          >
            {cat.replace(/-/g, " ")}
          </Box>
        ))}
      </Box>

      {/* Products */}
      <Box sx={{ px: { xs: 2, md: 6 }, py: 4, flex: 1 }}>
        {loading || categoryProductsLoading ? (
          <Box sx={{ display: "flex", justifyContent: "center", p: 8 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Grid container spacing={3}>
            {filteredItems.map((p) => (
              <Grid key={p.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                <ShopCard product={p} />
              </Grid>
            ))}
          </Grid>
        )}
        {!loading && !categoryProductsLoading && filteredItems.length === 0 && (
          <Box sx={{ textAlign: "center", py: 8 }}>
            <Typography sx={{ fontSize: "16px", color: "var(--text-secondary)" }}>
              No products found.
            </Typography>
          </Box>
        )}
      </Box>

      {/* Footer */}
      <Box
        sx={{
          bgcolor: "var(--text-primary)",
          color: "white",
          textAlign: "center",
          py: 3,
          px: 2,
        }}
      >
        <Typography sx={{ fontSize: "14px", color: "var(--text-muted)" }}>
          &copy; {new Date().getFullYear()} Dealport. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
}
