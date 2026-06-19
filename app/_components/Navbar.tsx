"use client";
import { AppBar, Toolbar, Typography, InputBase, Box, Avatar, Badge, IconButton } from "@mui/material";
import { Search, Bell, Sun, Moon, Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { useSidebar } from "./DashboardLayout";
import { useThemeMode } from "../lib/ThemeContext";

const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/order-management": "Order Management",
  "/customers": "Customers",
  "/coupon-code": "Coupon Code",
  "/categories": "Categories",
  "/transaction": "Transaction",
  "/brands": "Brand",
  "/products/add": "Add Products",
  "/product-media": "Product Media",
  "/product-list": "Product List",
  "/product-reviews": "Product Reviews",
  "/admin-role": "Admin Role",
  "/control-authority": "Control Authority",
};

export default function Navbar() {
  const { setMobileOpen } = useSidebar();
  const pathname = usePathname();
  const { mode, toggle } = useThemeMode();

  return (
    <AppBar position="static" elevation={0} sx={{ bgcolor: "var(--bg-paper)", borderBottom: "1px solid #E5E7EB" }}>
      <Toolbar sx={{ height: 64, px: { xs: 1.5, sm: 3 } }}>

        {/* Left: Hamburger + Title */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexShrink: 0 }}>
          <IconButton
            onClick={() => setMobileOpen(true)}
            sx={{ display: { md: "none" }, color: "#4B5563", p: 0.5 }}
          >
            <Menu size={24} />
          </IconButton>
          <Typography sx={{ fontSize: "22px", fontWeight: 700, color: "var(--text-primary)", whiteSpace: "nowrap" }}>
            {pageTitles[pathname] || "Dashboard"}
          </Typography>
        </Box>

        {/* Right Side */}
        <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 1, sm: 2.5 }, ml: "auto" }}>

          {/* Search */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, bgcolor: "var(--bg-hover)", borderRadius: "50px", px: { xs: 1.5, sm: 2 }, py: { xs: 0.5, sm: 1 }, width: { xs: 100, sm: 200, md: 320, lg: 407 } }}>
            <InputBase placeholder="Search data, users, or reports" sx={{ fontSize: "14px", color: "var(--text-secondary)", flex: 1, minWidth: 0 }} />
            <Search size={20} color="var(--text-secondary)" />
          </Box>

          {/* Bell */}
          <Box sx={{ position: "relative", cursor: "pointer" }}>
            <Bell size={20} color="#4B5563" />
            <Box sx={{ position: "absolute", top: 0, right: 0, width: 8, height: 8, bgcolor: "red", borderRadius: "50%" }} />
          </Box>

          {/* Mode Toggle */}
          <Box
            onClick={toggle}
            sx={{
              display: { xs: "none", sm: "flex" },
              alignItems: "center",
              width: 48,
              height: 24,
              bgcolor: mode === "dark" ? "#374151" : "#EAF8E7",
              borderRadius: "50px",
              px: 0.5,
              cursor: "pointer",
              transition: "background-color 0.2s",
            }}
          >
            <Box
              sx={{
                width: 16,
                height: 16,
                bgcolor: "var(--bg-paper)",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: 1,
                ml: mode === "dark" ? 0 : "auto",
                mr: mode === "dark" ? "auto" : 0,
                transition: "margin 0.2s",
              }}
            >
              {mode === "dark" ? (
                <Moon size={10} color="#6B7280" />
              ) : (
                <Sun size={10} color="#16a34a" />
              )}
            </Box>
          </Box>

          {/* Avatar */}
          <Avatar src="/avatar.jpg" sx={{ width: { xs: 32, sm: 40 }, height: { xs: 32, sm: 40 } }} />

        </Box>
      </Toolbar>
    </AppBar>
  );
}