"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Box, Typography, Grid, Paper, CircularProgress, Select,
  MenuItem, FormControl,
} from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../lib/store";
import { fetchProducts, fetchCategoryList } from "../lib/productsSlice";
import Link from "next/link";

interface MediaItem {
  imageUrl: string;
  productId: number;
  productTitle: string;
  category: string;
}

export default function ProductMediaPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading, categoryList } = useSelector(
    (s: RootState) => s.products
  );
  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategoryList());
  }, [dispatch]);

  const allMedia = useMemo(() => {
    const result: MediaItem[] = [];
    items.forEach((p) => {
      const images = p.images && p.images.length > 0 ? p.images : [p.thumbnail].filter(Boolean);
      images.forEach((img) => {
        if (img) {
          result.push({
            imageUrl: img,
            productId: p.id,
            productTitle: p.title,
            category: p.category,
          });
        }
      });
    });
    return result;
  }, [items]);

  const filteredMedia = useMemo(() => {
    if (!selectedCategory) return allMedia;
    return allMedia.filter((m) => m.category === selectedCategory);
  }, [allMedia, selectedCategory]);

  if (loading && items.length === 0) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", p: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5, width: "100%" }}>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1.5 }}>
        <Typography sx={{ fontSize: "22px", fontWeight: 700, color: "var(--text-primary)" }}>
          Product Media
        </Typography>
        <FormControl size="small" sx={{ minWidth: 180 }}>
          <Select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            displayEmpty
            sx={{
              borderRadius: "8px",
              fontSize: "13px",
              color: "var(--text-secondary)",
              bgcolor: "var(--bg-paper)",
              "& .MuiOutlinedInput-notchedOutline": { borderColor: "var(--border)" },
            }}
          >
            <MenuItem value="">
              <em>All Categories</em>
            </MenuItem>
            {categoryList.map((c) => (
              <MenuItem key={c} value={c} sx={{ fontSize: "13px", textTransform: "capitalize" }}>
                {c.replace(/-/g, " ")}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {filteredMedia.length === 0 ? (
        <Box sx={{ p: 6, textAlign: "center" }}>
          <Typography sx={{ fontSize: "15px", color: "var(--text-secondary)" }}>
            {selectedCategory ? "No media found for this category" : "No media found"}
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={2}>
          {filteredMedia.map((m, index) => (
            <Grid key={`${m.productId}-${index}`} size={{ xs: 6, sm: 4, md: 3, lg: 2 }}>
              <Link href={`/product/${m.productId}`} style={{ textDecoration: "none" }}>
                <Paper
                  sx={{
                    borderRadius: "12px",
                    overflow: "hidden",
                    boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.2)",
                    transition: "all 0.25s ease",
                    cursor: "pointer",
                    "&:hover": {
                      boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: "100%",
                      aspectRatio: "1 / 1",
                      bgcolor: "var(--bg-hover)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={m.imageUrl}
                      alt={m.productTitle}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        const img = e.target as HTMLImageElement;
                        if (!img.dataset.proxied && img.src) {
                          img.dataset.proxied = "1";
                          img.src = `/api/proxy-image?url=${encodeURIComponent(img.src)}`;
                        }
                      }}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </Box>
                  <Box sx={{ p: 1.5 }}>
                    <Typography
                      sx={{
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "var(--text-primary)",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {m.productTitle}
                    </Typography>
                    <Typography sx={{ fontSize: "11px", color: "var(--text-secondary)", mt: 0.25, textTransform: "capitalize" }}>
                      {m.category.replace(/-/g, " ")}
                    </Typography>
                  </Box>
                </Paper>
              </Link>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
