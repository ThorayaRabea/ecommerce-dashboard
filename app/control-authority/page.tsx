"use client";

import { useEffect, useState, useMemo } from "react";
import {
  Box, Typography, TextField, Table, TableHead, TableBody, TableRow, TableCell,
  TableContainer, Avatar, Select, MenuItem, InputBase, CircularProgress,
} from "@mui/material";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../lib/store";
import { fetchUsers, setUserRole } from "../lib/userSlice";
import type { User } from "@/interfaces/home";
import { HorizontalDotsIcon } from "../_components/icons";

const roleColors: Record<string, string> = {
  admin: "#EF4343",
  moderator: "#F59F0A",
  user: "#4EA674",
};

const ROWS_PER_PAGE = 8;

export default function ControlAuthorityPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { users, loading } = useSelector((s: RootState) => s.users);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    dispatch(fetchUsers({ limit: 100 }));
  }, [dispatch]);

  useEffect(() => {
    setPage(1);
  }, [search]);

  const filtered = useMemo(() => {
    if (!search.trim()) return users;
    const q = search.toLowerCase();
    return users.filter(
      (u) =>
        `${u.firstName} ${u.lastName}`.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q)
    );
  }, [users, search]);

  const totalPages = Math.ceil(filtered.length / ROWS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ROWS_PER_PAGE, page * ROWS_PER_PAGE);

  const totalUsers = users.filter((u) => u.role === "user").length;
  const totalAdmins = users.filter((u) => u.role === "admin").length;
  const totalMods = users.filter((u) => u.role === "moderator").length;

  const summaryCards = [
    { label: "Total Users", value: totalUsers },
    { label: "Total Admins", value: totalAdmins },
    { label: "Total Moderators", value: totalMods },
  ];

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
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3, width: "100%" }}>
      <Typography sx={{ fontSize: "20px", fontWeight: 700, color: "var(--text-primary)" }}>
        Control Authority
      </Typography>

      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
        {summaryCards.map((card) => (
          <Box
            key={card.label}
            sx={{
              flex: "1 1 180px",
              bgcolor: "var(--bg-paper)",
              borderRadius: "8px",
              p: 2.5,
              boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.08)",
            }}
          >
            <Typography sx={{ fontSize: "13px", color: "var(--text-secondary)", mb: 0.5 }}>
              {card.label}
            </Typography>
            <Typography sx={{ fontSize: "28px", fontWeight: 700, color: "var(--text-primary)" }}>
              {card.value}
            </Typography>
          </Box>
        ))}
      </Box>

      <Box
        sx={{
          bgcolor: "var(--bg-paper)",
          borderRadius: "8px",
          boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.08)",
          p: 2.5,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            bgcolor: "var(--bg-hover)",
            borderRadius: "8px",
            px: 1.5,
            py: 1,
            mb: 2.5,
            maxWidth: 320,
          }}
        >
          <Search size={16} color="var(--text-secondary)" />
          <InputBase
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ fontSize: "14px", color: "var(--text-secondary)", flex: 1 }}
          />
        </Box>

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", p: 6 }}>
            <CircularProgress />
          </Box>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600, color: "var(--text-secondary)", fontSize: "12px" }}>User</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: "var(--text-secondary)", fontSize: "12px" }}>Email</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: "var(--text-secondary)", fontSize: "12px" }}>Company</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: "var(--text-secondary)", fontSize: "12px" }}>Current Role</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: "var(--text-secondary)", fontSize: "12px" }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginated.map((user: User) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                        <Avatar src={user.image} sx={{ width: 32, height: 32 }}>
                          {user.firstName.charAt(0)}
                        </Avatar>
                        <Typography sx={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)" }}>
                          {user.firstName} {user.lastName}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ fontSize: "13px", color: "var(--text-secondary)" }}>
                        {user.email}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ fontSize: "13px", color: "var(--text-primary)" }}>
                        {user.company?.name || "-"}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 0.5,
                          px: 1,
                          py: 0.25,
                          borderRadius: "4px",
                          bgcolor: `${roleColors[user.role] || "#4EA674"}18`,
                          color: roleColors[user.role] || "#4EA674",
                          fontSize: "12px",
                          fontWeight: 600,
                        }}
                      >
                        <Box
                          sx={{
                            width: 6,
                            height: 6,
                            borderRadius: "50%",
                            bgcolor: roleColors[user.role] || "#4EA674",
                          }}
                        />
                        {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Select
                        size="small"
                        value={user.role}
                        onChange={(e) =>
                          dispatch(setUserRole({ userId: user.id, role: e.target.value }))
                        }
                        sx={{
                          fontSize: "12px",
                          minWidth: 100,
                          "& .MuiOutlinedInput-notchedOutline": { borderColor: "var(--border)" },
                          "& .MuiSelect-select": { py: 0.5 },
                        }}
                      >
                        <MenuItem value="admin" sx={{ fontSize: "13px" }}>Admin</MenuItem>
                        <MenuItem value="moderator" sx={{ fontSize: "13px" }}>Moderator</MenuItem>
                        <MenuItem value="user" sx={{ fontSize: "13px" }}>User</MenuItem>
                      </Select>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        {!loading && totalPages > 1 && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 1.5,
              pt: 2.5,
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
        )}
      </Box>
    </Box>
  );
}
