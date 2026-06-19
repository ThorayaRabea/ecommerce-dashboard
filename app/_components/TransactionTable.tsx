"use client";
import { useState, useMemo } from "react";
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
  CircularProgress,
} from "@mui/material";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import type { RootState } from "../lib/store";
import type { Product, User } from "@/interfaces/home";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import { FilterIcon, SortIcon, HorizontalDotsIcon } from "./icons";

type TransStatus = "Completed" | "Pending" | "Cancelled";

export interface Transaction {
  id: string;
  customer: string;
  date: string;
  total: number;
  method: string;
  status: TransStatus;
}

const methods = ["Visa", "PayPal", "Mastercard", "Skrill", "Payoneer"];
const statusColor: Record<TransStatus, string> = {
  Completed: "#21C45D",
  Pending: "#F59F0A",
  Cancelled: "#EF4343",
};

export function deriveTransactions(items: Product[], users: User[]): Transaction[] {
  if (!items.length || !users.length) return [];
  return items.map((product, i) => {
    const user = users[i % users.length];
    let status: TransStatus;
    if (product.stock === 0) status = "Cancelled";
    else if (product.stock < 20) status = "Pending";
    else status = "Completed";
    const date = new Date(product.meta.createdAt);
    return {
      id: `#TXN${String(product.id).padStart(5, '0')}`,
      customer: `${user.firstName} ${user.lastName}`,
      date: `${String(date.getDate()).padStart(2, '0')} ${date.toLocaleString('en', { month: 'short' })} ${date.getFullYear()}`,
      total: product.price * (product.minimumOrderQuantity || 1),
      method: methods[i % 5],
      status,
    };
  });
}

const tabs = ["All Orders", "Completed", "Pending", "Cancelled"];
const ROWS_PER_PAGE = 5;

export default function TransactionTable() {
  const router = useRouter();
  const { items } = useSelector((s: RootState) => s.products);
  const { users, loading: usersLoading } = useSelector((s: RootState) => s.users);
  const [activeTab, setActiveTab] = useState("All Orders");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const transactions = useMemo(
    () => deriveTransactions(items, users),
    [items, users]
  );

  const filtered = useMemo(
    () =>
      transactions.filter((t) => {
        const matchesSearch =
          t.id.toLowerCase().includes(search.toLowerCase()) ||
          t.customer.toLowerCase().includes(search.toLowerCase());
        const matchesTab = activeTab === "All Orders" || t.status === activeTab;
        return matchesSearch && matchesTab;
      }),
    [search, activeTab, transactions]
  );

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
      {/* Filter Tabs */}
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
                  {transactions.length}
                </Box>
              </Box>
            ) : (
              tab
            )}
          </Box>
        ))}
      </Box>

      {/* Search + Icons */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1,
          bgcolor: "var(--bg-hover)",
          borderRadius: "10px",
          px: 2,
          py: 1,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, flex: 1 }}>
          <Search size={16} color="var(--text-secondary)" />
          <InputBase
            placeholder="Search by transaction ID or customer..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            sx={{ fontSize: "13px", color: "var(--text-secondary)", flex: 1 }}
          />
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 32,
              height: 32,
              borderRadius: "8px",
              cursor: "pointer",
              color: "var(--text-secondary)",
              "&:hover": { bgcolor: "#EAF8E7", color: "#4EA674" },
            }}
          >
            <FilterIcon />
          </Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 32,
              height: 32,
              borderRadius: "8px",
              cursor: "pointer",
              color: "var(--text-secondary)",
              "&:hover": { bgcolor: "#EAF8E7", color: "#4EA674" },
            }}
          >
            <SortIcon />
          </Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 32,
              height: 32,
              borderRadius: "8px",
              cursor: "pointer",
              color: "var(--text-secondary)",
              "&:hover": { bgcolor: "#EAF8E7", color: "#4EA674" },
            }}
          >
            <HorizontalDotsIcon />
          </Box>
        </Box>
      </Box>

      {/* Table */}
      <TableContainer sx={{ overflowX: "auto" }}>
        <Table sx={{ tableLayout: "fixed" }}>
          <TableHead>
            <TableRow sx={{ bgcolor: "#EAF8E7" }}>
              {["Customer Id", "Name", "Date", "Total", "Method", "Status", "Action"].map(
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
            {paginated.map((t) => (
              <TableRow
                key={t.id}
                sx={{
                  "&:hover": { bgcolor: "var(--bg-hover)" },
                  transition: "background-color 0.15s",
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
                  {t.id}
                </TableCell>
                <TableCell
                  sx={{
                    fontSize: "14px",
                    color: "var(--text-primary)",
                    fontWeight: 600,
                    py: 1.5,
                    borderBottom: "1px solid #F3F4F6",
                  }}
                >
                  {t.customer}
                </TableCell>
                <TableCell
                  sx={{
                    fontSize: "14px",
                    color: "var(--text-secondary)",
                    py: 1.5,
                    borderBottom: "1px solid #F3F4F6",
                    whiteSpace: "nowrap",
                  }}
                >
                  {t.date}
                </TableCell>
                <TableCell
                  sx={{
                    fontSize: "14px",
                    color: "var(--text-primary)",
                    fontWeight: 600,
                    py: 1.5,
                    borderBottom: "1px solid #F3F4F6",
                  }}
                >
                  ${t.total.toFixed(2)}
                </TableCell>
                <TableCell
                  sx={{
                    fontSize: "14px",
                    color: "var(--text-secondary)",
                    py: 1.5,
                    borderBottom: "1px solid #F3F4F6",
                  }}
                >
                  {t.method}
                </TableCell>
                <TableCell
                  sx={{
                    py: 1.5,
                    borderBottom: "1px solid #F3F4F6",
                  }}
                >
                  <Box
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      px: 1.5,
                      py: 0.25,
                      borderRadius: "50px",
                      fontSize: "12px",
                      fontWeight: 600,
                      color: statusColor[t.status],
                      bgcolor: `${statusColor[t.status]}1A`,
                    }}
                  >
                    {t.status}
                  </Box>
                </TableCell>
                <TableCell
                  sx={{
                    py: 1.5,
                    borderBottom: "1px solid #F3F4F6",
                  }}
                >
                  <Typography
                    onClick={() => router.push(`/transaction/${encodeURIComponent(t.id)}`)}
                    sx={{
                      fontSize: "13px",
                      fontWeight: 600,
                      color: "#4EA674",
                      cursor: "pointer",
                      "&:hover": { textDecoration: "underline" },
                    }}
                  >
                    View Details
                  </Typography>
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
