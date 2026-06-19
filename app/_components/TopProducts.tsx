import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Box, Typography, InputBase, CircularProgress, Menu, MenuItem, IconButton,
  Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button,
} from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../lib/store";
import { fetchProductsBySearch, fetchSortedProducts, setSortParams, deleteProduct } from "../lib/productsSlice";
import { Search, ArrowUpDown, Trash2, Pencil } from "lucide-react";
import Link from "next/link";

const sortOptions = [
  { label: "Default", sortBy: "", order: "asc" },
  { label: "Title A-Z", sortBy: "title", order: "asc" },
  { label: "Title Z-A", sortBy: "title", order: "desc" },
  { label: "Price Low-High", sortBy: "price", order: "asc" },
  { label: "Price High-Low", sortBy: "price", order: "desc" },
];

export default function TopProducts() {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading, error, searchResults, searchLoading, sortBy, sortOrder } = useSelector(
    (state: RootState) => state.products
  );
  const [query, setQuery] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const router = useRouter();
  const [sortAnchor, setSortAnchor] = useState<HTMLElement | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<number | null>(null);

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (!query.trim()) return;
    timerRef.current = setTimeout(() => {
      dispatch(fetchProductsBySearch(query.trim()));
    }, 400);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [query, dispatch]);

  const activeLabel = sortOptions.find(
    (o) => o.sortBy === sortBy && o.order === sortOrder
  )?.label ?? "Default";

  const handleSort = useCallback(
    (opt: typeof sortOptions[number]) => {
      setSortAnchor(null);
      dispatch(setSortParams({ sortBy: opt.sortBy, order: opt.order }));
      if (opt.sortBy) {
        dispatch(fetchSortedProducts({ sortBy: opt.sortBy, order: opt.order }));
      } else {
        // Re-fetch default (unsorted) — reuse fetchProducts
        // For now just re-fetch with empty params is same as default
        dispatch(fetchSortedProducts({ sortBy: "title", order: "asc" }));
      }
    },
    [dispatch]
  );

  const displayItems = query.trim() ? searchResults : items;

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 4, textAlign: "center", color: "error.main" }}>
        {error}
      </Box>
    );
  }

  return (
    <Box
      sx={{
        bgcolor: "var(--bg-paper)",
        p: 2.5,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        borderRadius: "8px",
        boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.2)",
        height: "100%",
      }}
    >
      {/* Top Row */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography
          sx={{ fontSize: "18px", fontWeight: 700, color: "var(--text-primary)" }}
        >
          Top Products
        </Typography>
        <Box
          onClick={(e) => setSortAnchor(e.currentTarget)}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            fontSize: "14px",
            color: "#6467F2",
            cursor: "pointer",
            "&:hover": { textDecoration: "underline" },
          }}
        >
          <ArrowUpDown size={14} />
          {activeLabel}
        </Box>
        <Menu
          anchorEl={sortAnchor}
          open={!!sortAnchor}
          onClose={() => setSortAnchor(null)}
        >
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

      {/* Search */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          bgcolor: "var(--bg-hover)",
          borderRadius: "8px",
          px: 1.5,
          py: 1,
        }}
      >
        <Search size={16} color="var(--text-secondary)" />
        <InputBase
          placeholder="Search by product name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          sx={{ fontSize: "14px", color: "var(--text-secondary)", flex: 1 }}
        />
        {searchLoading && <CircularProgress size={16} />}
      </Box>

      {/* Products List */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
        {displayItems.slice(0, 4).map((product) => (
          <Box
            key={product.id}
            component={Link}
            href={`/product/${product.id}`}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              py: 1,
              borderBottom: "1px solid #F3F4F6",
              textDecoration: "none",
              cursor: "pointer",
              "&:hover": { bgcolor: "var(--bg-hover)" },
              borderRadius: "4px",
              px: 0.5,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                minWidth: 0,
              }}
            >
              <Box
                sx={{
                  width: { xs: 40, sm: 48 },
                  height: { xs: 40, sm: 48 },
                  borderRadius: "8px",
                  bgcolor: "var(--bg-subtle)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                }}
              >
                <img
                  src={product.thumbnail || ""}
                  alt={product.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const img = e.target as HTMLImageElement;
                    if (!img.dataset.proxied && img.src) {
                      img.dataset.proxied = "1";
                      img.src = `/api/proxy-image?url=${encodeURIComponent(img.src)}`;
                    }
                  }}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  sx={{
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "var(--text-primary)",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    maxWidth: 140,
                  }}
                >
                  {product.title}
                </Typography>
                <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)" }}>
                  Item: #{product.id}
                </Typography>
              </Box>
            </Box>
            <Typography
              sx={{ fontSize: "14px", fontWeight: 700, color: "var(--text-primary)" }}
            >
              ${product.price}
            </Typography>
            <Box sx={{ display: "flex", gap: 0.25 }}>
              <IconButton
                size="small"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  router.push(`/product/${product.id}/edit`);
                }}
              >
                <Pencil size={14} color="#4EA674" />
              </IconButton>
              <IconButton
                size="small"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setDeleteTarget(product.id);
                }}
              >
                <Trash2 size={14} color="#EF4343" />
              </IconButton>
            </Box>
          </Box>
        ))}
      </Box>

      <Dialog open={!!deleteTarget} onClose={() => setDeleteTarget(null)}>
        <DialogTitle>Delete this product?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this product? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteTarget(null)} sx={{ color: "var(--text-secondary)" }}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              if (deleteTarget !== null) dispatch(deleteProduct(deleteTarget));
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
