"use client";
import { useState, useEffect, useRef, useMemo } from "react";
import {
  Box,
  Typography,
  InputBase,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Menu,
  MenuItem,
} from "@mui/material";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import { FilterIcon, SortIcon, HorizontalDotsIcon } from "./icons";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../lib/store";
import { fetchProductsBySearch, fetchSortedProducts, setSortParams, fetchCategoryList, fetchProductsByCategory } from "../lib/productsSlice";
import type { Product } from "@/interfaces/home";

const sortOptions = [
  { label: "Default", sortBy: "", order: "asc" },
  { label: "Title A-Z", sortBy: "title", order: "asc" },
  { label: "Title Z-A", sortBy: "title", order: "desc" },
  { label: "Price Low-High", sortBy: "price", order: "asc" },
  { label: "Price High-Low", sortBy: "price", order: "desc" },
  { label: "Rating High-Low", sortBy: "rating", order: "desc" },
];

const tabs = ["All Products", "Featured Products", "On Sale", "Out of Stock"];

const ROWS_PER_PAGE = 5;

function toCategoryItem(p: Product, index: number) {
  return {
    no: index + 1,
    id: p.id,
    title: p.title,
    thumbnail: p.thumbnail,
    category: p.category,
    price: p.price,
    stock: p.stock,
    rating: p.rating,
  };
}

export default function CategoryTable() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { items, searchResults, searchLoading, sortBy, sortOrder, categoryList, categoryProducts } = useSelector(
    (s: RootState) => s.products
  );
  const [activeTab, setActiveTab] = useState("All Products");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [sortAnchor, setSortAnchor] = useState<HTMLElement | null>(null);
  const [categoryAnchor, setCategoryAnchor] = useState<HTMLElement | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeSortLabel = sortOptions.find(
    (o) => o.sortBy === sortBy && o.order === sortOrder
  )?.label ?? "Default";

  useEffect(() => {
    if (categoryList.length === 0) dispatch(fetchCategoryList());
  }, [dispatch, categoryList.length]);

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (!search.trim()) return;
    timerRef.current = setTimeout(() => {
      dispatch(fetchProductsBySearch(search.trim()));
    }, 400);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [search, dispatch]);

  const handleSort = (opt: typeof sortOptions[number]) => {
    setSortAnchor(null);
    dispatch(setSortParams({ sortBy: opt.sortBy, order: opt.order }));
    if (opt.sortBy) {
      dispatch(fetchSortedProducts({ sortBy: opt.sortBy, order: opt.order }));
    }
  };

  const source = search.trim()
    ? searchResults
    : selectedCategory
    ? categoryProducts
    : items;

  useEffect(() => {
    if (selectedCategory) dispatch(fetchProductsByCategory(selectedCategory));
  }, [selectedCategory, dispatch]);

  const filtered = useMemo(() => {
    const mapped = source.map((p, i) => toCategoryItem(p, i));
    return mapped.filter((item) => {
      const matchesTab =
        activeTab === "All Products" ||
        (activeTab === "Featured Products" && item.rating >= 4.5) ||
        (activeTab === "On Sale" && item.stock > 0 && item.stock < 10) ||
        (activeTab === "Out of Stock" && item.stock === 0);
      return matchesTab;
    });
  }, [source, activeTab]);

  const totalPages = Math.ceil(filtered.length / ROWS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ROWS_PER_PAGE, page * ROWS_PER_PAGE);

  const pageNumbers = useMemo(() => {
    const pages: (number | "ellipsis")[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (page > 3) pages.push("ellipsis");
      const start = Math.max(2, page - 1);
      const end = Math.min(totalPages - 1, page + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (page < totalPages - 2) pages.push("ellipsis");
      pages.push(totalPages);
    }
    return pages;
  }, [totalPages, page]);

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
        width: "100%",
      }}
    >
      {/* Filter Tabs + Search Row */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 1.5,
        }}
      >
        {/* Tabs */}
        <Box sx={{ display: "flex", gap: 0.5 }}>
          {tabs.map((cat) => (
            <Box
              key={cat}
              onClick={() => {
                setActiveTab(cat);
                setPage(1);
              }}
              sx={{
                px: 2,
                py: 0.75,
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "13px",
                fontWeight: 600,
                color: "var(--text-primary)",
                bgcolor: cat === activeTab ? "white" : "#EAF8E7",
                transition: "all 0.15s",
                "&:hover": {
                  bgcolor: cat === activeTab ? "var(--bg-hover)" : "#D0EDC8",
                },
              }}
            >
              {cat === "All Products" ? (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  All Products
                  <Box
                    sx={{
                      fontSize: "11px",
                      fontWeight: 700,
                      color: "#4EA674",
                      bgcolor: "#EAF8E7",
                      px: 1,
                      py: 0.25,
                      borderRadius: "50px",
                    }}
                  >
                    {filtered.length}
                  </Box>
                </Box>
              ) : (
                cat
              )}
            </Box>
          ))}
        </Box>

        {/* Search + Icons */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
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
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              sx={{ fontSize: "14px", color: "var(--text-secondary)", flex: 1 }}
            />
            {searchLoading && <Box sx={{ width: 16, height: 16, borderRadius: "50%", border: "2px solid #4EA674", borderTopColor: "transparent", animation: "spin 0.6s linear infinite" }} />}
          </Box>
          <Box
            onClick={(e) => setCategoryAnchor(e.currentTarget)}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 0.5,
              px: 1,
              height: 34,
              borderRadius: "8px",
              border: "1px solid #E5E7EB",
              cursor: "pointer",
              fontSize: "12px",
              color: selectedCategory ? "#4EA674" : "var(--text-secondary)",
              fontWeight: 500,
              "&:hover": { bgcolor: "var(--bg-hover)" },
            }}
          >
            {selectedCategory || "All Categories"}
          </Box>
          <Menu
            anchorEl={categoryAnchor}
            open={!!categoryAnchor}
            onClose={() => setCategoryAnchor(null)}
          >
            <MenuItem
              selected={!selectedCategory}
              onClick={() => { setSelectedCategory(""); setCategoryAnchor(null); setPage(1); }}
              sx={{ fontSize: "14px" }}
            >
              All Categories
            </MenuItem>
            {categoryList.map((cat) => (
              <MenuItem
                key={cat}
                selected={selectedCategory === cat}
                onClick={() => { setSelectedCategory(cat); setCategoryAnchor(null); setPage(1); }}
                sx={{ fontSize: "14px" }}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1).replace(/-/g, " ")}
              </MenuItem>
            ))}
          </Menu>
          <Box
            onClick={(e) => setSortAnchor(e.currentTarget)}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 34,
              height: 34,
              borderRadius: "8px",
              border: "1px solid #E5E7EB",
              cursor: "pointer",
              "&:hover": { bgcolor: "var(--bg-hover)" },
            }}
          >
            <SortIcon />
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
      </Box>

      {/* Table */}
      <TableContainer sx={{ overflowX: "auto" }}>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: "#EAF8E7" }}>
              {["No", "Product", "Category", "Price", "Rating", "Stock", "Action"].map((col) => (
                <TableCell
                  key={col}
                  sx={{
                    fontSize: "12px",
                    color: "var(--text-secondary)",
                    fontWeight: 500,
                    borderBottom: "1px solid #F3F4F6",
                    py: 1,
                    whiteSpace: "nowrap",
                  }}
                >
                  {col}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {paginated.map((item) => (
              <TableRow
                key={item.no}
                onClick={() => router.push(`/product/${item.id}`)}
                sx={{
                  "&:hover": { bgcolor: "var(--bg-hover)" },
                  transition: "background-color 0.15s",
                  cursor: "pointer",
                }}
              >
                <TableCell
                  sx={{
                    fontSize: "14px",
                    color: "var(--text-primary)",
                    fontWeight: 600,
                    py: 1.5,
                    borderBottom: "1px solid #F3F4F6",
                  }}
                >
                  {String(item.no).padStart(2, "0")}
                </TableCell>
                <TableCell
                  sx={{
                    fontSize: "14px",
                    color: "var(--text-secondary)",
                    py: 1.5,
                    borderBottom: "1px solid #F3F4F6",
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: "8px",
                        bgcolor: "var(--bg-subtle)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        overflow: "hidden",
                        flexShrink: 0,
                      }}
                    >
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        style={{ width: "100%", height: "100%", objectFit: "contain" }}
                      />
                    </Box>
                    {item.title}
                  </Box>
                </TableCell>
                <TableCell sx={{ fontSize: "14px", color: "var(--text-secondary)", py: 1.5, borderBottom: "1px solid #F3F4F6" }}>
                  {item.category}
                </TableCell>
                <TableCell sx={{ fontSize: "14px", color: "var(--text-primary)", fontWeight: 600, py: 1.5, borderBottom: "1px solid #F3F4F6" }}>
                  ${item.price.toFixed(2)}
                </TableCell>
                <TableCell sx={{ fontSize: "14px", color: "var(--text-primary)", fontWeight: 600, py: 1.5, borderBottom: "1px solid #F3F4F6" }}>
                  {item.rating.toFixed(1)}
                </TableCell>
                <TableCell sx={{ fontSize: "14px", color: item.stock > 0 ? "#21C45D" : "#EF4343", fontWeight: 600, py: 1.5, borderBottom: "1px solid #F3F4F6" }}>
                  {item.stock}
                </TableCell>
                <TableCell sx={{ py: 1.5, borderBottom: "1px solid #F3F4F6" }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Box sx={{ cursor: "pointer", color: "var(--text-secondary)", "&:hover": { color: "#4EA674" } }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M21.44 11.05L12.25 20.24C11.1242 21.3658 9.59723 21.9983 8.005 22H4C3.73478 22 3.48043 21.8946 3.29289 21.7071C3.10536 21.5196 3 21.2652 3 21V16.99C3.00169 15.3978 3.63395 13.8709 4.76 12.75L13.94 3.56C14.4406 3.05913 15.1072 2.75684 15.8167 2.70567C16.5262 2.6545 17.2294 2.85773 17.795 3.28C18.241 3.61726 18.6059 4.04778 18.8616 4.54089C19.1173 5.034 19.2568 5.57718 19.27 6.13C19.2832 6.68282 19.1698 7.23159 18.9384 7.73555C18.7069 8.2395 18.3637 8.68592 17.935 9.04L8.755 18.23C8.56547 18.4196 8.3111 18.5251 8.045 18.5251C7.7789 18.5251 7.52453 18.4196 7.335 18.23C7.14547 18.0405 7.03992 17.7861 7.03992 17.52C7.03992 17.2539 7.14547 16.9995 7.335 16.81L16.335 7.81" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </Box>
                    <Box sx={{ cursor: "pointer", color: "var(--text-secondary)", "&:hover": { color: "#EF4343" } }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3 6H5H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M10 11V17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M14 11V17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </Box>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 1.5,
          pt: 1,
        }}
      >
        <Box
          component="button"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.75,
            px: 2,
            py: 1,
            borderRadius: "8px",
            border: "1px solid #E5E7EB",
            bgcolor: page === 1 ? "var(--bg-hover)" : "white",
            color: page === 1 ? "#D1D5DB" : "var(--text-primary)",
            fontSize: "13px",
            fontWeight: 600,
            cursor: page === 1 ? "not-allowed" : "pointer",
            "&:hover:not(:disabled)": { borderColor: "var(--text-muted)" },
          }}
        >
          <ChevronLeft size={16} />
          Previous
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          {pageNumbers.map((p, i) =>
            p === "ellipsis" ? (
              <Box
                key={`ellipsis-${i}`}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 32,
                  height: 32,
                  borderRadius: "8px",
                  border: "1px solid #E5E7EB",
                  bgcolor: "var(--bg-paper)",
                }}
              >
                <HorizontalDotsIcon />
              </Box>
            ) : (
              <Box
                component="button"
                key={p}
                onClick={() => setPage(p)}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 32,
                  height: 32,
                  borderRadius: "8px",
                  border: "1px solid",
                  borderColor: p === page ? "#4EA674" : "var(--border)",
                  bgcolor: p === page ? "#4EA674" : "white",
                  color: p === page ? "white" : "var(--text-secondary)",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                  "&:hover": {
                    borderColor: "#4EA674",
                    bgcolor: p === page ? "#4EA674" : "#F0FDF4",
                  },
                }}
              >
                {p}
              </Box>
            )
          )}
        </Box>

        <Box
          component="button"
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.75,
            px: 2,
            py: 1,
            borderRadius: "8px",
            border: "1px solid #E5E7EB",
            bgcolor: page === totalPages ? "var(--bg-hover)" : "white",
            color: page === totalPages ? "#D1D5DB" : "var(--text-primary)",
            fontSize: "13px",
            fontWeight: 600,
            cursor: page === totalPages ? "not-allowed" : "pointer",
            "&:hover:not(:disabled)": { borderColor: "var(--text-muted)" },
          }}
        >
          Next
          <ChevronRight size={16} />
        </Box>
      </Box>
    </Box>
  );
}
