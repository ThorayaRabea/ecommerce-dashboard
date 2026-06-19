"use client";
import { useState, useMemo } from "react";
import {
  Box,
  Avatar,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
} from "@mui/material";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HorizontalDotsIcon } from "./icons";
import { useSelector } from "react-redux";
import type { RootState } from "../lib/store";
import type { User } from "@/interfaces/home";

type CustomerStatus = "Active" | "Inactive" | "VIP";

const statuses: CustomerStatus[] = ["Active", "Inactive", "VIP"];

const statusColor: Record<CustomerStatus, string> = {
  Active: "#21C45D",
  Inactive: "#EF4343",
  VIP: "#FBBD23",
};

const ROWS_PER_PAGE = 5;

const headers = ["Customer ID", "Name", "Phone", "Order Count", "Total Spend", "Status", "Action"];

function toCustomer(user: User) {
  return {
    id: `#${user.id}`,
    name: `${user.firstName} ${user.lastName}`,
    phone: user.phone,
    orders: Math.floor(1 + ((user.id * 7) % 20)),
    spent: 29 + user.id * 47,
    status: statuses[user.id % 3],
    avatar: user.image,
  };
}

export default function CustomerTable({
  selectedId,
  onSelect,
  week,
}: {
  selectedId?: string;
  onSelect: (id: string) => void;
  week?: string;
}) {
  const { users } = useSelector((s: RootState) => s.users);
  const [page, setPage] = useState(1);

  const allRows = useMemo(() => users.map(toCustomer), [users]);
  const activeCustomers = week === "Last week" ? allRows.slice(25) : allRows;
  const totalPages = Math.ceil(activeCustomers.length / ROWS_PER_PAGE);
  const paginated = activeCustomers.slice((page - 1) * ROWS_PER_PAGE, page * ROWS_PER_PAGE);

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
      <TableContainer sx={{ overflowX: "hidden" }}>
        <Table sx={{ tableLayout: "fixed" }}>
          <TableHead>
            <TableRow sx={{ bgcolor: "#EAF8E7" }}>
              {headers.map((col, idx) => (
                <TableCell
                  key={col}
                  sx={{
                    fontSize: "12px",
                    color: "var(--text-secondary)",
                    fontWeight: 500,
                    borderBottom: "1px solid #F3F4F6",
                    py: 1,
                    whiteSpace: "nowrap",
                    width: idx === 0 ? "13%" : idx === 1 ? "25%" : idx === 2 ? "18%" : idx === 3 ? "12%" : idx === 4 ? "12%" : idx === 5 ? "10%" : "10%",
                  }}
                >
                  {col}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {paginated.map((customer) => (
              <TableRow
                key={customer.id}
                onClick={() => onSelect(customer.id)}
                sx={{
                  bgcolor: selectedId === customer.id ? "#EAF8E7" : "transparent",
                  cursor: "pointer",
                  "&:hover": { bgcolor: selectedId === customer.id ? "#D0EDC8" : "var(--bg-hover)" },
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
                  {customer.id}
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
                    <Avatar
                      src={customer.avatar || undefined}
                      sx={{
                        width: 36,
                        height: 36,
                        fontSize: "14px",
                        fontWeight: 600,
                        bgcolor: "#4EA674",
                        color: "white",
                      }}
                    >
                      {customer.name.split(" ").map((n) => n[0]).join("")}
                    </Avatar>
                    {customer.name}
                  </Box>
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
                  {customer.phone}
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
                  {customer.orders}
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
                  ${customer.spent.toFixed(2)}
                </TableCell>
                <TableCell
                  sx={{
                    py: 1.5,
                    borderBottom: "1px solid #F3F4F6",
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <Box
                      sx={{
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        bgcolor: statusColor[customer.status],
                      }}
                    />
                    <Box sx={{ fontSize: "14px", color: "var(--text-primary)" }}>
                      {customer.status}
                    </Box>
                  </Box>
                </TableCell>
                <TableCell
                  sx={{
                    py: 1.5,
                    borderBottom: "1px solid #F3F4F6",
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 28,
                        height: 28,
                        borderRadius: "6px",
                        cursor: "pointer",
                        "&:hover": { bgcolor: "var(--bg-subtle)" },
                      }}
                    >
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6.44444 7.30626H13.5556M6.44444 10.8618H11.7778M15.3333 2.86182C16.0406 2.86182 16.7189 3.14277 17.219 3.64287C17.719 4.14296 18 4.82124 18 5.52848V12.6396C18 13.3468 17.719 14.0251 17.219 14.5252C16.7189 15.0253 16.0406 15.3063 15.3333 15.3063H10.8889L6.44444 17.9729V15.3063H4.66667C3.95942 15.3063 3.28115 15.0253 2.78105 14.5252C2.28095 14.0251 2 13.3468 2 12.6396V5.52848C2 4.82124 2.28095 4.14296 2.78105 3.64287C3.28115 3.14277 3.95942 2.86182 4.66667 2.86182H15.3333Z" stroke="var(--text-secondary)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 28,
                        height: 28,
                        borderRadius: "6px",
                        cursor: "pointer",
                        "&:hover": { bgcolor: "var(--bg-subtle)" },
                      }}
                    >
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12.2833 7.49995L11.995 14.9999M8.005 14.9999L7.71667 7.49995M13.125 4.49411C14.0948 4.56919 15.0616 4.67954 16.0233 4.82495C16.3083 4.86828 16.5917 4.91411 16.875 4.96328M16.0233 4.82495L15.1333 16.3941C15.097 16.8651 14.8842 17.3051 14.5375 17.626C14.1908 17.9469 13.7358 18.1251 13.2633 18.1249H6.73667C6.26425 18.1251 5.80919 17.9469 5.46248 17.626C5.11578 17.3051 4.90299 16.8651 4.86667 16.3941L3.97667 4.82495M3.97667 4.82495C3.69167 4.86745 3.40833 4.91328 3.125 4.96245M3.97667 4.82495C4.93844 4.67955 5.9052 4.56919 6.875 4.49411M13.125 4.49411V3.73078C13.125 2.74745 12.3667 1.92745 11.3833 1.89661C10.4613 1.86714 9.53865 1.86714 8.61667 1.89661C7.63333 1.92745 6.875 2.74828 6.875 3.73078V4.49411M13.125 4.49411C11.0448 4.33334 8.95523 4.33334 6.875 4.49411" stroke="var(--text-secondary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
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
