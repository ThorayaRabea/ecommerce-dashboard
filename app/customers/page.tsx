 "use client";
import { useEffect, useState, useRef } from "react";
import { Box, Grid, InputBase, Typography, Avatar, Chip, CircularProgress } from "@mui/material";
import { Search } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../lib/store";
import { fetchUsers, searchUsers } from "../lib/userSlice";
import type { User } from "@/interfaces/home";
import CustomerStatsCard from "../_components/CustomerStatsCard";
import CustomerChart from "../_components/CustomerChart";
import CustomerTable from "../_components/CustomerTable";
import CustomerDetails from "../_components/CustomerDetails";

export default function CustomersPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { users, total, searchResults, searchTotal, searchLoading } = useSelector((s: RootState) => s.users);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("This week");
  const [query, setQuery] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const selectedUser = users.find((u) => `#${u.id}` === selectedId) as User | undefined;

  const handleSelect = (id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (!query.trim()) return;
    timerRef.current = setTimeout(() => {
      dispatch(searchUsers(query.trim()));
    }, 400);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [query, dispatch]);

  const statsCards = [
    { title: "Total Users", value: total.toLocaleString(), change: "+12.5%", isPositive: true, subtitle: "Registered users" },
    { title: "New Users", value: "4,562", change: "+8.2%", isPositive: true, subtitle: "Last 7 days" },
    { title: "Visitors", value: "38,420", change: "-3.1%", isPositive: false, subtitle: "Last 7 days" },
  ];

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5, width: "100%" }}>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, height: "100%" }}>
            {statsCards.map((card) => (
              <CustomerStatsCard key={card.title} data={card} />
            ))}
          </Box>
        </Grid>
        <Grid size={{ xs: 12, md: 8 }}>
          <CustomerChart activeTab={activeTab} onTabChange={setActiveTab} />
        </Grid>
      </Grid>

      {/* User Search */}
      <Box sx={{ bgcolor: "var(--bg-paper)", p: 2.5, borderRadius: "12px", boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.08)" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, bgcolor: "var(--bg-hover)", borderRadius: "8px", px: 1.5, py: 1 }}>
          <Search size={16} color="var(--text-secondary)" />
          <InputBase
            placeholder="Search users by name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            sx={{ fontSize: "14px", color: "var(--text-secondary)", flex: 1 }}
          />
          {searchLoading && <CircularProgress size={16} />}
          {query.trim() && !searchLoading && (
            <Typography sx={{ fontSize: "12px", color: "var(--text-muted)" }}>
              {searchTotal} result{searchTotal !== 1 ? "s" : ""}
            </Typography>
          )}
        </Box>

        {query.trim() && searchResults.length > 0 && (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1, mt: 2 }}>
            {searchResults.map((user) => (
              <Box
                key={user.id}
                onClick={() => {
                  handleSelect(`#${user.id}`);
                  setQuery("");
                }}
                sx={{
                  display: "flex", alignItems: "center", gap: 1.5, p: 1.5,
                  borderRadius: "8px", cursor: "pointer",
                  "&:hover": { bgcolor: "var(--bg-hover)" },
                }}
              >
                <Avatar src={user.image} sx={{ width: 36, height: 36 }}>
                  {user.firstName.charAt(0)}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography sx={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>
                    {user.firstName} {user.lastName}
                  </Typography>
                  <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)" }}>
                    {user.email} · {user.company.title}
                  </Typography>
                </Box>
                <Chip
                  label={user.role}
                  size="small"
                  sx={{
                    fontSize: "11px", fontWeight: 600,
                    color: user.role === "admin" ? "#EF4343" : user.role === "moderator" ? "#F59F0A" : "#4EA674",
                    bgcolor: user.role === "admin" ? "#FFEBEE" : user.role === "moderator" ? "#FFF3E0" : "#E8F9EE",
                  }}
                />
              </Box>
            ))}
          </Box>
        )}
      </Box>

      {/* Customer Table + Details */}
      <Box sx={{ display: "flex", gap: 2, width: "100%" }}>
        <Box
          sx={{
            width: selectedUser ? "70%" : "100%",
            minWidth: 0,
            transition: "width 0.3s ease",
          }}
        >
          <CustomerTable
            selectedId={selectedId ?? undefined}
            onSelect={handleSelect}
            week={activeTab}
          />
        </Box>
        <Box
          sx={{
            width: selectedUser ? "30%" : "0%",
            minWidth: 0,
            flexShrink: 0,
            overflow: "hidden",
            opacity: selectedUser ? 1 : 0,
            transition: "width 0.3s ease, opacity 0.25s ease",
          }}
        >
          {selectedUser && <CustomerDetails user={selectedUser} />}
        </Box>
      </Box>
    </Box>
  );
}
