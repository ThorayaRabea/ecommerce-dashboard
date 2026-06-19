"use client";
import { useEffect, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { Box, Typography, Grid, CircularProgress, Chip, Rating, Button } from "@mui/material";
import { ShoppingBag, ArrowBack, Inventory } from "@mui/icons-material";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../../lib/store";
import { fetchProductsByCategory } from "../../lib/productsSlice";
import Link from "next/link";

export default function CategoryProductsPage() {
  const { slug } = useParams();
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { categoryProducts, categoryProductsTotal, categoryProductsLoading } = useSelector(
    (s: RootState) => s.products
  );

  useEffect(() => {
    if (slug && typeof slug === "string") dispatch(fetchProductsByCategory(slug));
  }, [slug, dispatch]);

  const categoryName = useMemo(() => {
    if (typeof slug !== "string") return "";
    return slug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
  }, [slug]);

  const totalStock = useMemo(
    () => categoryProducts.reduce((sum, p) => sum + p.stock, 0),
    [categoryProducts]
  );
  const avgRating = useMemo(
    () =>
      categoryProducts.length > 0
        ? categoryProducts.reduce((sum, p) => sum + p.rating, 0) / categoryProducts.length
        : 0,
    [categoryProducts]
  );

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3, width: "100%" }}>
      {/* Back button */}
      <Button
        startIcon={<ArrowBack />}
        onClick={() => router.back()}
        sx={{ alignSelf: "flex-start", color: "var(--text-secondary)", fontSize: "14px" }}
      >
        Back
      </Button>

      {/* Header */}
      <Box
        sx={{
          bgcolor: "var(--bg-paper)",
          borderRadius: "16px",
          boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.08)",
          p: { xs: 2.5, sm: 4 },
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { sm: "center" },
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Box>
          <Typography sx={{ fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 1, mb: 0.5 }}>
            Category
          </Typography>
          <Typography sx={{ fontSize: { xs: "22px", sm: "28px" }, fontWeight: 700, color: "var(--text-primary)" }}>
            {categoryName}
          </Typography>
        </Box>
        <Box sx={{ display: "flex", gap: 3 }}>
          <Box sx={{ textAlign: "center" }}>
            <Typography sx={{ fontSize: "24px", fontWeight: 700, color: "#4EA674" }}>
              {categoryProductsTotal}
            </Typography>
            <Typography sx={{ fontSize: "12px", color: "var(--text-muted)" }}>Products</Typography>
          </Box>
          <Box sx={{ textAlign: "center" }}>
            <Typography sx={{ fontSize: "24px", fontWeight: 700, color: "var(--text-primary)" }}>
              {totalStock}
            </Typography>
            <Typography sx={{ fontSize: "12px", color: "var(--text-muted)" }}>In Stock</Typography>
          </Box>
          <Box sx={{ textAlign: "center" }}>
            <Typography sx={{ fontSize: "24px", fontWeight: 700, color: "#F59E0B" }}>
              {avgRating.toFixed(1)}
            </Typography>
            <Typography sx={{ fontSize: "12px", color: "var(--text-muted)" }}>Avg Rating</Typography>
          </Box>
        </Box>
      </Box>

      {/* Products Grid */}
      {categoryProductsLoading ? (
        <Box sx={{ display: "flex", justifyContent: "center", p: 8 }}>
          <CircularProgress />
        </Box>
      ) : categoryProducts.length === 0 ? (
        <Box sx={{ textAlign: "center", p: 8, color: "var(--text-muted)" }}>
          <Inventory sx={{ fontSize: 48, mb: 1 }} />
          <Typography>No products found in this category.</Typography>
        </Box>
      ) : (
        <Grid container spacing={2.5}>
          {categoryProducts.map((p) => (
            <Grid key={p.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <Box
                component={Link}
                href={`/product/${p.id}`}
                sx={{
                  bgcolor: "var(--bg-paper)",
                  borderRadius: "12px",
                  boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.08)",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  textDecoration: "none",
                  transition: "box-shadow 0.2s, transform 0.2s",
                  "&:hover": {
                    boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
                    transform: "translateY(-2px)",
                  },
                  height: "100%",
                }}
              >
                {/* Image */}
                <Box
                  sx={{
                    width: "100%",
                    aspectRatio: "1 / 1",
                    bgcolor: "var(--bg-hover)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    p: 2,
                  }}
                >
                  <img
                    src={p.thumbnail}
                    alt={p.title}
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                  />
                </Box>

                {/* Details */}
                <Box sx={{ p: 2, display: "flex", flexDirection: "column", gap: 1, flex: 1 }}>
                  <Typography
                    sx={{
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "var(--text-primary)",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {p.title}
                  </Typography>

                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <Rating value={p.rating} precision={0.1} readOnly size="small" />
                    <Typography sx={{ fontSize: "12px", color: "var(--text-muted)" }}>
                      ({p.rating.toFixed(1)})
                    </Typography>
                  </Box>

                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mt: "auto" }}>
                    <Typography sx={{ fontSize: "18px", fontWeight: 700, color: "var(--text-primary)" }}>
                      ${p.price.toFixed(2)}
                    </Typography>
                    <Chip
                      icon={<ShoppingBag sx={{ fontSize: 14 }} />}
                      label={p.stock > 0 ? `${p.stock}` : "Out"}
                      size="small"
                      sx={{
                        bgcolor: p.stock > 0 ? "#EAF8E7" : "#FEF2F2",
                        color: p.stock > 0 ? "#4EA674" : "#EF4343",
                        fontWeight: 600,
                        fontSize: "11px",
                      }}
                    />
                  </Box>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
