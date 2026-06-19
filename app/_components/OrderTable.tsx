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
import { FilterIcon, SortIcon, HorizontalDotsIcon, DeliveryIcon } from "./icons";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../lib/store";
import { fetchProductsBySearch, fetchSortedProducts, setSortParams } from "../lib/productsSlice";
import type { Product } from "@/interfaces/home";

const deliveryStatuses = ["Delivered", "Pending", "Shipped", "Cancelled"] as const;
type DeliveryStatus = typeof deliveryStatuses[number];
type PaymentStatus = "Paid" | "Unpaid";

const paymentColor: Record<PaymentStatus, string> = {
  Paid: "#21C45D",
  Unpaid: "#EF4343",
};

const sortOptions = [
  { label: "Default", sortBy: "", order: "asc" },
  { label: "Title A-Z", sortBy: "title", order: "asc" },
  { label: "Title Z-A", sortBy: "title", order: "desc" },
  { label: "Price Low-High", sortBy: "price", order: "asc" },
  { label: "Price High-Low", sortBy: "price", order: "desc" },
];

const deliveryColor: Record<DeliveryStatus, string> = {
  Delivered: "#21C45D",
  Pending: "#F59F0A",
  Shipped: "var(--text-primary)",
  Cancelled: "#EF4343",
};

const ROWS_PER_PAGE = 5;
const tabs = ["All Orders", "Delivered", "Pending", "Shipped", "Cancelled"];

function toOrderRow(p: Product, index: number) {
  const status = deliveryStatuses[index % deliveryStatuses.length];
  const payment: PaymentStatus = index % 2 === 0 ? "Paid" : "Unpaid";
  return {
    id: `#${(6542 + index * 137).toString().slice(0, 4)}`,
    productId: p.id,
    title: p.title,
    thumbnail: p.thumbnail,
    date: `${String(1 + (index % 4)).padStart(2, "0")} Oct | ${String(8 + (index * 17) % 10).padStart(2, "0")}:${String((index * 23) % 60).padStart(2, "0")} am`,
    price: p.price,
    payment,
    status,
  };
}

export default function OrderTable() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { items, searchResults, searchLoading, sortBy, sortOrder } = useSelector(
    (s: RootState) => s.products
  );
  const [activeTab, setActiveTab] = useState("All Orders");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [sortAnchor, setSortAnchor] = useState<HTMLElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeSortLabel = sortOptions.find(
    (o) => o.sortBy === sortBy && o.order === sortOrder
  )?.label ?? "Default";

  const handleSort = (opt: typeof sortOptions[number]) => {
    setSortAnchor(null);
    dispatch(setSortParams({ sortBy: opt.sortBy, order: opt.order }));
    if (opt.sortBy) {
      dispatch(fetchSortedProducts({ sortBy: opt.sortBy, order: opt.order }));
    }
  };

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

  const source = search.trim() ? searchResults : items;

  const filtered = useMemo(() => {
    const mapped = source.map((p, i) => toOrderRow(p, i));
    return mapped.filter((o) => {
      const matchesSearch =
        o.id.toLowerCase().includes(search.toLowerCase()) ||
        o.title.toLowerCase().includes(search.toLowerCase());
      const matchesTab = activeTab === "All Orders" || o.status === activeTab;
      return matchesSearch && matchesTab;
    });
  }, [source, search, activeTab]);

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
        <Box sx={{ display: "flex", gap: 0.5 }}>
          {tabs.map((tab) => (
            <Box
              key={tab}
              onClick={() => {
                setActiveTab(tab);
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
                bgcolor: tab === activeTab ? "white" : "#EAF8E7",
                transition: "all 0.15s",
                "&:hover": {
                  bgcolor: tab === activeTab ? "var(--bg-hover)" : "#D0EDC8",
                },
              }}
            >
              {tab === "All Orders" ? (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  All Orders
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
                tab
              )}
            </Box>
          ))}
        </Box>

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
               width: { xs: 180, sm: 250 },
            }}
          >
            <Search size={16} color="var(--text-secondary)" />
            <InputBase
              placeholder="Search by order ID or customer..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              sx={{ fontSize: "12px", color: "var(--text-secondary)", flex: 1 }}
            />
            {searchLoading && <Box sx={{ width: 16, height: 16, borderRadius: "50%", border: "2px solid #4EA674", borderTopColor: "transparent", animation: "spin 0.6s linear infinite" }} />}
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", width: 34, height: 34, borderRadius: "8px", border: "1px solid #E5E7EB", cursor: "pointer", "&:hover": { bgcolor: "var(--bg-hover)" } }}>
            <FilterIcon />
          </Box>
          <Box onClick={(e) => setSortAnchor(e.currentTarget)} sx={{ display: "flex", alignItems: "center", justifyContent: "center", width: 34, height: 34, borderRadius: "8px", border: "1px solid #E5E7EB", cursor: "pointer", "&:hover": { bgcolor: "var(--bg-hover)" } }}>
            <SortIcon />
          </Box>
          <Menu anchorEl={sortAnchor} open={!!sortAnchor} onClose={() => setSortAnchor(null)}>
            {sortOptions.map((opt) => (
              <MenuItem key={opt.label} selected={opt.sortBy === sortBy && opt.order === sortOrder} onClick={() => handleSort(opt)} sx={{ fontSize: "14px" }}>
                {opt.label}
              </MenuItem>
            ))}
          </Menu>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", width: 34, height: 34, borderRadius: "8px", border: "1px solid #E5E7EB", cursor: "pointer", "&:hover": { bgcolor: "var(--bg-hover)" } }}>
            <HorizontalDotsIcon />
          </Box>
        </Box>
      </Box>

      {/* Table */}
      <TableContainer sx={{ overflowX: "auto" }}>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: "#EAF8E7" }}>
              {["Order ID", "Product", "Date", "Price", "Payment", "Status"].map(
                (col) => (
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
                )
              )}
            </TableRow>
          </TableHead>
          <TableBody>
            {paginated.map((order) => (
              <TableRow
                key={order.id}
                onClick={() => router.push(`/product/${order.productId}`)}
                sx={{
                  "&:hover": { bgcolor: "var(--bg-hover)" },
                  transition: "background-color 0.15s",
                  cursor: "pointer",
                }}
              >
                <TableCell sx={{ fontSize: "14px", color: "var(--text-primary)", fontWeight: 600, py: 1.5, borderBottom: "1px solid #F3F4F6" }}>
                  {order.id}
                </TableCell>
                <TableCell sx={{ fontSize: "14px", color: "var(--text-secondary)", py: 1.5, borderBottom: "1px solid #F3F4F6" }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                    <Box sx={{ width: 40, height: 40, borderRadius: "8px", bgcolor: "var(--bg-subtle)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: 0 }}>
                      <img src={order.thumbnail} alt={order.title} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                    </Box>
                    {order.title}
                  </Box>
                </TableCell>
                <TableCell sx={{ fontSize: "14px", color: "var(--text-secondary)", py: 1.5, borderBottom: "1px solid #F3F4F6", whiteSpace: "nowrap" }}>
                  {order.date}
                </TableCell>
                <TableCell sx={{ fontSize: "14px", color: "var(--text-primary)", fontWeight: 600, py: 1.5, borderBottom: "1px solid #F3F4F6" }}>
                  ${order.price.toFixed(2)}
                </TableCell>
                <TableCell sx={{ py: 1.5, borderBottom: "1px solid #F3F4F6" }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <Box sx={{ width: 7, height: 7, borderRadius: "50%", bgcolor: paymentColor[order.payment] }} />
                    <Typography sx={{ fontSize: "14px", color: "var(--text-primary)" }}>{order.payment}</Typography>
                  </Box>
                </TableCell>
                <TableCell sx={{ py: 1.5, borderBottom: "1px solid #F3F4F6" }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <Box sx={{ color: deliveryColor[order.status], display: "flex" }}>
                      <DeliveryIcon />
                    </Box>
                    <Typography sx={{ fontSize: "14px", color: deliveryColor[order.status] }}>
                      {order.status}
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1.5, pt: 1 }}>
        <Box
          component="button"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          sx={{ display: "flex", alignItems: "center", gap: 0.75, px: 2, py: 1, borderRadius: "8px", border: "1px solid #E5E7EB", bgcolor: page === 1 ? "var(--bg-hover)" : "white", color: page === 1 ? "#D1D5DB" : "var(--text-primary)", fontSize: "13px", fontWeight: 600, cursor: page === 1 ? "not-allowed" : "pointer", "&:hover:not(:disabled)": { borderColor: "var(--text-muted)" } }}
        >
          <ChevronLeft size={16} />
          Previous
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          {pageNumbers.map((p, i) =>
            p === "ellipsis" ? (
              <Box key={`ellipsis-${i}`} sx={{ display: "flex", alignItems: "center", justifyContent: "center", width: 32, height: 32, borderRadius: "8px", border: "1px solid #E5E7EB", bgcolor: "var(--bg-paper)" }}>
                <HorizontalDotsIcon />
              </Box>
            ) : (
              <Box component="button" key={p} onClick={() => setPage(p)}
                sx={{ display: "flex", alignItems: "center", justifyContent: "center", width: 32, height: 32, borderRadius: "8px", border: "1px solid", borderColor: p === page ? "#4EA674" : "var(--border)", bgcolor: p === page ? "#4EA674" : "white", color: p === page ? "white" : "var(--text-secondary)", fontSize: "13px", fontWeight: 600, cursor: "pointer", "&:hover": { borderColor: "#4EA674", bgcolor: p === page ? "#4EA674" : "#F0FDF4" } }}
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
          sx={{ display: "flex", alignItems: "center", gap: 0.75, px: 2, py: 1, borderRadius: "8px", border: "1px solid #E5E7EB", bgcolor: page === totalPages ? "var(--bg-hover)" : "white", color: page === totalPages ? "#D1D5DB" : "var(--text-primary)", fontSize: "13px", fontWeight: 600, cursor: page === totalPages ? "not-allowed" : "pointer", "&:hover:not(:disabled)": { borderColor: "var(--text-muted)" } }}
        >
          Next
          <ChevronRight size={16} />
        </Box>
      </Box>
    </Box>
  );
}
