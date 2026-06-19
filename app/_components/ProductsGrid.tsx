"use client";

import { useEffect, useState, useMemo, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Box, Typography, Grid, CircularProgress, Chip, Rating,
  InputBase, Menu, MenuItem, Button, IconButton,
  Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions,
} from "@mui/material";
import { Search, ShoppingBag, ArrowUpDown, Trash2, Pencil } from "lucide-react";
import type { RootState, AppDispatch } from "../lib/store";
import {
  fetchProducts,
  fetchProductsBySearch,
  fetchSortedProducts,
  setSortParams,
  deleteProduct,
} from "../lib/productsSlice";
import type { Product } from "@/interfaces/home";

const sortOptions = [
  { label: "Default", sortBy: "", order: "asc" },
  { label: "Title A-Z", sortBy: "title", order: "asc" },
  { label: "Title Z-A", sortBy: "title", order: "desc" },
  { label: "Price Low-High", sortBy: "price", order: "asc" },
  { label: "Price High-Low", sortBy: "price", order: "desc" },
  { label: "Rating High-Low", sortBy: "rating", order: "desc" },
];

const ROWS_PER_PAGE = 12;

function ProductCard({ p, onDelete }: { p: Product; onDelete: (product: Product) => void }) {
  const router = useRouter();
  return (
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
        height: "100%",
        position: "relative",
        "&:hover": {
          boxShadow: "0px 4px 16px rgba(0,0,0,0.12)",
          transform: "translateY(-3px)",
        },
        "&:hover .delete-btn": { opacity: 1 },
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
          p: 2.5,
          position: "relative",
        }}
      >
        {p.discountPercentage > 0 && (
          <Chip
            label={`-${p.discountPercentage.toFixed(0)}%`}
            size="small"
            sx={{
              position: "absolute",
              top: 8,
              left: 8,
              bgcolor: "#EF4343",
              color: "white",
              fontWeight: 700,
              fontSize: "10px",
              height: 20,
            }}
          />
        )}
        <img
          src={p.thumbnail || ""}
          alt={p.title}
          referrerPolicy="no-referrer"
          onError={(e) => {
            const img = e.target as HTMLImageElement;
            if (!img.dataset.proxied && img.src) {
              img.dataset.proxied = "1";
              img.src = `/api/proxy-image?url=${encodeURIComponent(img.src)}`;
            }
          }}
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
        <Box
          className="delete-btn"
          sx={{
            position: "absolute",
            top: 6,
            right: 6,
            display: "flex",
            gap: 0.5,
            opacity: 0,
            transition: "opacity 0.2s",
          }}
        >
          <IconButton
            size="small"
            sx={{ bgcolor: "rgba(255,255,255,0.9)", "&:hover": { bgcolor: "#fff" } }}
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              router.push(`/product/${p.id}/edit`);
            }}
          >
            <Pencil size={16} color="#4EA674" />
          </IconButton>
          <IconButton
            size="small"
            sx={{ bgcolor: "rgba(255,255,255,0.9)", "&:hover": { bgcolor: "#fff" } }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onDelete(p);
            }}
          >
            <Trash2 size={16} color="#EF4343" />
          </IconButton>
        </Box>
      </Box>

      <Box sx={{ p: 2, display: "flex", flexDirection: "column", gap: 1, flex: 1 }}>
        <Typography sx={{ fontSize: "11px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.3 }}>
          {p.category}
        </Typography>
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
          <Typography sx={{ fontSize: "11px", color: "var(--text-muted)" }}>
            ({p.rating.toFixed(1)})
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mt: "auto" }}>
          <Box>
            <Typography sx={{ fontSize: "18px", fontWeight: 700, color: "var(--text-primary)" }}>
              ${p.price.toFixed(2)}
            </Typography>
            {p.discountPercentage > 0 && (
              <Typography sx={{ fontSize: "11px", color: "var(--text-muted)", textDecoration: "line-through" }}>
                ${(p.price / (1 - p.discountPercentage / 100)).toFixed(2)}
              </Typography>
            )}
          </Box>
          <Chip
            icon={<ShoppingBag size={14} />}
            label={p.stock > 0 ? `${p.stock} in stock` : "Out of stock"}
            size="small"
            sx={{
              bgcolor: p.stock > 0 ? "#EAF8E7" : "#FEF2F2",
              color: p.stock > 0 ? "#4EA674" : "#EF4343",
              fontWeight: 600,
              fontSize: "10px",
              height: 22,
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}

export default function ProductsGrid() {
  const dispatch = useDispatch<AppDispatch>();
  const { items, productsLoaded, loading, searchResults, searchLoading, sortBy, sortOrder } = useSelector(
    (s: RootState) => s.products
  );
  const [search, setSearch] = useState("");
  const [sortAnchor, setSortAnchor] = useState<HTMLElement | null>(null);
  const [page, setPage] = useState(0);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);

  useEffect(() => {
    if (!productsLoaded) dispatch(fetchProducts());
  }, [dispatch, productsLoaded]);

  useEffect(() => {
    if (!search.trim()) return;
    const timer = setTimeout(() => dispatch(fetchProductsBySearch(search.trim())), 400);
    return () => clearTimeout(timer);
  }, [search, dispatch]);

  const displayItems = search.trim() ? searchResults : items;

  const pageCount = Math.ceil(displayItems.length / ROWS_PER_PAGE);
  const paginatedItems = displayItems.slice(page * ROWS_PER_PAGE, (page + 1) * ROWS_PER_PAGE);

  useEffect(() => {
    setPage(0);
  }, [search]);

  const handleSort = (opt: (typeof sortOptions)[number]) => {
    setSortAnchor(null);
    dispatch(setSortParams({ sortBy: opt.sortBy, order: opt.order }));
    if (opt.sortBy) {
      dispatch(fetchSortedProducts({ sortBy: opt.sortBy, order: opt.order }));
    }
  };

  const activeLabel = sortOptions.find(
    (o) => o.sortBy === sortBy && o.order === sortOrder
  )?.label ?? "Default";

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3, width: "100%" }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { sm: "center" },
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Typography sx={{ fontSize: "13px", color: "var(--text-muted)" }}>
          {displayItems.length} product{displayItems.length !== 1 ? "s" : ""} available
        </Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              bgcolor: "var(--bg-hover)",
              borderRadius: "8px",
              px: 1.5,
              py: 0.75,
              width: { xs: 160, sm: 220 },
            }}
          >
            <Search size={16} color="var(--text-secondary)" />
            <InputBase
              placeholder="Search by product name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{ fontSize: "14px", color: "var(--text-secondary)", flex: 1 }}
            />
            {searchLoading && <CircularProgress size={14} />}
          </Box>
          <Box
            onClick={(e) => setSortAnchor(e.currentTarget)}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              px: 1.5,
              height: 34,
              borderRadius: "8px",
              border: "1px solid #E5E7EB",
              cursor: "pointer",
              fontSize: "12px",
              color: "var(--text-secondary)",
              fontWeight: 500,
              "&:hover": { bgcolor: "var(--bg-hover)" },
            }}
          >
            <ArrowUpDown size={14} />
            {activeLabel}
          </Box>
          <Menu anchorEl={sortAnchor} open={!!sortAnchor} onClose={() => setSortAnchor(null)}>
            {sortOptions.map((opt) => (
              <MenuItem
                key={opt.label}
                selected={opt.sortBy === sortBy && opt.order === sortOrder}
                onClick={() => handleSort(opt)}
                sx={{ fontSize: "14px" }}
              >
                {opt.label}
              </MenuItem>
            ))}
          </Menu>
        </Box>
      </Box>

      {/* Products Grid */}
      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", p: 8 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <Grid container spacing={2.5}>
            {paginatedItems.map((p) => (
              <Grid key={p.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                <ProductCard p={p} onDelete={setDeleteTarget} />
              </Grid>
            ))}
          </Grid>

          {/* Pagination */}
          {pageCount > 1 && (
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 1, mt: 2 }}>
              <Button
                size="small"
                disabled={page === 0}
                onClick={() => setPage((prev) => prev - 1)}
                sx={{ fontSize: "13px", color: "var(--text-secondary)" }}
              >
                Previous
              </Button>
              {Array.from({ length: pageCount }, (_, i) => (
                <Box
                  key={i}
                  onClick={() => setPage(i)}
                  sx={{
                    width: 32,
                    height: 32,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "8px",
                    bgcolor: page === i ? "#4EA674" : "transparent",
                    color: page === i ? "white" : "var(--text-secondary)",
                    fontWeight: page === i ? 600 : 400,
                    fontSize: "14px",
                    cursor: "pointer",
                    "&:hover": { bgcolor: page === i ? "#4EA674" : "var(--bg-subtle)" },
                  }}
                >
                  {i + 1}
                </Box>
              ))}
              <Button
                size="small"
                disabled={page === pageCount - 1}
                onClick={() => setPage((prev) => prev + 1)}
                sx={{ fontSize: "13px", color: "var(--text-secondary)" }}
              >
                Next
              </Button>
            </Box>
          )}
        </>
      )}

      <Dialog open={!!deleteTarget} onClose={() => setDeleteTarget(null)}>
        <DialogTitle>Delete this product?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete "{deleteTarget?.title}"? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteTarget(null)} sx={{ color: "var(--text-secondary)" }}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              if (deleteTarget) dispatch(deleteProduct(deleteTarget.id));
              setDeleteTarget(null);
            }}
            color="error"
            variant="contained"
            sx={{ borderRadius: "8px" }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
