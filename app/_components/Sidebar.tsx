"use client";
import { useEffect } from "react";
import {
  Box,
  List,
  ListItem,
  ListItemText,
  Typography,
  Avatar,
  Drawer,
} from "@mui/material";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { Home, ShoppingCart, Users, CreditCard, Star } from "lucide-react";
import { fetchAdmin } from "../lib/adminSlice";
import type { RootState, AppDispatch } from "../lib/store";
import {
  ShopIcon,
  LogoutIcon,
  ExternalLinkIcon,
  CategoriesIcon,
  AddProductIcon,
  ProductMediaIcon,
  ProductReviewsIcon,
  ProductListIcon,
  AdminRoleIcon,
  ControlAuthorityIcon,
} from "./icons";
import { useSidebar } from "./DashboardLayout";

interface MenuItem {
  label: string;
  path: string;
  icon: React.ComponentType<{ size?: number }>;
}

const menuItems: MenuItem[] = [
  { label: "Dashboard", path: "/", icon: Home },
  { label: "Order Management", path: "/order-management", icon: ShoppingCart },
  { label: "Customers", path: "/customers", icon: Users },
  { label: "Categories", path: "/categories", icon: CategoriesIcon },
  { label: "Transaction", path: "/transaction", icon: CreditCard },
  { label: "Brand", path: "/brands", icon: Star },
];

const productItems: MenuItem[] = [
  { label: "Add Products", path: "/products/add", icon: AddProductIcon },
  { label: "Product Media", path: "/product-media", icon: ProductMediaIcon },
  { label: "Product List", path: "/products", icon: ProductListIcon },
  { label: "Product Reviews", path: "/product-reviews", icon: ProductReviewsIcon },
];

const adminItems: MenuItem[] = [
  { label: "Admin Role", path: "/admin-role", icon: AdminRoleIcon },
  { label: "Control Authority", path: "/control-authority", icon: ControlAuthorityIcon },
];

const SIDEBAR_WIDTH = 260;

const MenuSection = ({
  title,
  items,
  currentPath,
  onItemClick,
}: {
  title: string;
  items: MenuItem[];
  currentPath: string;
  onItemClick?: () => void;
}) => (
  <Box sx={{ mb: 2 }}>
    <Typography
      sx={{
        color: "var(--text-secondary)",
        fontSize: "14px",
        lineHeight: "24px",
        fontFamily: "var(--font-lato)",
        mb: 1,
      }}
    >
      {title}
    </Typography>
    <List disablePadding>
      {items.map((item) => {
        const isActive = currentPath === item.path;
        return (
          <Link
            key={item.label}
            href={item.path}
            style={{ textDecoration: "none", color: "inherit" }}
            onClick={onItemClick}
          >
            <ListItem
              sx={{
                borderRadius: "8px",
                cursor: "pointer",
                py: 1,
                px: 1.5,
                gap: 1.5,
                backgroundColor: isActive ? "#4EA674" : "transparent",
                color: isActive ? "white" : "inherit",
                "& svg": { color: isActive ? "white" : "inherit" },
                "&:hover": {
                  backgroundColor: "#4EA674",
                  color: "white",
                  "& svg": { color: "white" },
                },
              }}
            >
              <item.icon size={20} />
              <ListItemText
                primary={item.label}
                slotProps={{ primary: { sx: { fontSize: "14px" } } }}
              />
            </ListItem>
          </Link>
        );
      })}
    </List>
  </Box>
);

export default function Sidebar() {
  const { mobileOpen, setMobileOpen } = useSidebar();
  const pathname = usePathname();
  const dispatch = useDispatch<AppDispatch>();
  const { data: admin } = useSelector((s: RootState) => s.admin);

  useEffect(() => {
    if (!admin) {
      dispatch(fetchAdmin());
    }
  }, [admin, dispatch]);

  const content = (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        minHeight: "100vh",
      }}
    >
      {/* Logo */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 3,
        }}
      >
        <img src="/logo.png" alt="Dealport Logo" style={{ height: 32 }} />
        <img
          src="/arrow-menu-close.png"
          alt="close menu"
          style={{ width: 20, height: 20, cursor: "pointer" }}
        />
      </Box>

      <MenuSection title="Main menu" items={menuItems} currentPath={pathname} onItemClick={() => setMobileOpen(false)} />
      <MenuSection title="Products" items={productItems} currentPath={pathname} onItemClick={() => setMobileOpen(false)} />
      <MenuSection title="Admin" items={adminItems} currentPath={pathname} onItemClick={() => setMobileOpen(false)} />

      {/* User Profile */}
      <Box sx={{ pt: 2, borderTop: "1px solid #E5E7EB" }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            p: 1.5,
            borderRadius: "8px",
            cursor: "pointer",
            "&:hover": { boxShadow: "0px 2px 8px rgba(0,0,0,0.15)" },
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Avatar src={admin?.image || "/avatar.jpg"} sx={{ width: 32, height: 32 }} />
            <Box>
              <Typography
                sx={{ fontSize: "14px", fontWeight: 700, color: "var(--text-primary)" }}
              >
                {admin ? `${admin.firstName} ${admin.lastName}` : "Dealport"}
              </Typography>
              <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)" }}>
                {admin?.email || "Mark@thedesigner..."}
              </Typography>
            </Box>
          </Box>
          <LogoutIcon />
        </Box>

        <Link
          href="/shop"
          style={{ textDecoration: "none", color: "inherit" }}
          onClick={() => setMobileOpen(false)}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              p: 1.5,
              borderRadius: "8px",
              cursor: "pointer",
              "&:hover": { boxShadow: "0px 2px 8px rgba(0,0,0,0.15)" },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <ShopIcon />
              <Typography sx={{ fontSize: "14px", color: "var(--text-secondary)" }}>
                Your Shop
              </Typography>
            </Box>
            <ExternalLinkIcon />
          </Box>
        </Link>
      </Box>
    </Box>
  );
  return (
    <>
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          bgcolor: "var(--bg-paper)",
          minHeight: "100vh",
          width: SIDEBAR_WIDTH,
          p: 2,
          borderRight: "1px solid #E5E7EB",
        }}
      >
        {content}
      </Box>
      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: SIDEBAR_WIDTH,
            boxSizing: "border-box",
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            bgcolor: "var(--bg-paper)",
            height: "100%",
            width: SIDEBAR_WIDTH,
            p: 2,
          }}
        >
          {content}
        </Box>
      </Drawer>
    </>
  );
}
