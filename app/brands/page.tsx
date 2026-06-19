"use client";
import { useEffect, useMemo, useState } from "react";
import {
  Box, Typography, Grid, Paper, Chip, Table, TableHead, TableBody,
  TableRow, TableCell, TableContainer, Rating, CircularProgress, Button,
  InputBase,
} from "@mui/material";
import { Search, ArrowBack, Inventory2, Star, AttachMoney } from "@mui/icons-material";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../lib/store";
import { fetchProducts } from "../lib/productsSlice";

const avatarColors = [
  "#4EA674", "#6467F2", "#F59F0A", "#EF4343", "#8B5CF6",
  "#EC4899", "#14B8A6", "#F97316", "#06B6D4", "#6366F1",
  "#84CC16", "#D946EF", "#0EA5E9", "#10B981", "#EAB308",
];

function getColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return avatarColors[Math.abs(hash) % avatarColors.length];
}

const brandLogos: Record<string, string> = {
  "Apple": "https://download.logo.wine/logo/Apple/Apple-Logo.wine.png",
  "Asus": "https://download.logo.wine/logo/Asus/Asus-Logo.wine.png",
  "Calvin Klein": "https://download.logo.wine/logo/Calvin_Klein/Calvin_Klein-Logo.wine.png",
  "Chanel": "https://images.seeklogo.com/logo-png/28/2/chanel-logo-png_seeklogo-284915.png",
  "Dior": "https://download.logo.wine/logo/Dior/Dior-Logo.wine.png",
  "Dolce & Gabbana": "https://download.logo.wine/logo/Dolce_%26_Gabbana/Dolce_%26_Gabbana-Logo.wine.png",
  "Gucci": "https://download.logo.wine/logo/Gucci/Gucci-Logo.wine.png",
  "Nike": "https://download.logo.wine/logo/Nike/Nike-Logo.wine.png",
  "Puma": "https://download.logo.wine/logo/Puma/Puma-Logo.wine.png",
  "Rolex": "https://download.logo.wine/logo/Rolex/Rolex-Logo.wine.png",
  "Longines": "https://download.logo.wine/logo/Longines/Longines-Logo.wine.png",
  "Huawei": "https://download.logo.wine/logo/Huawei/Huawei-Logo.wine.png",
  "Lenovo": "https://download.logo.wine/logo/Lenovo/Lenovo-Logo.wine.png",
  "Dell": "https://download.logo.wine/logo/Dell/Dell-Logo.wine.png",
  "Gigabyte": "https://download.logo.wine/logo/Gigabyte/Gigabyte-Logo.wine.png",
  "Knoll": "https://download.logo.wine/logo/Knoll/Knoll-Logo.wine.png",
  "Amazon": "https://download.logo.wine/logo/Amazon/Amazon-Logo.wine.png",
  "Samsung": "https://download.logo.wine/logo/Samsung/Samsung-Logo.wine.png",
  "Oppo": "https://download.logo.wine/logo/Oppo/Oppo-Logo.wine.png",
  "Chrysler": "https://download.logo.wine/logo/Chrysler/Chrysler-Logo.wine.png",
  "Dodge": "https://download.logo.wine/logo/Dodge/Dodge-Logo.wine.png",
  "Kawasaki": "https://download.logo.wine/logo/Kawasaki_Heavy_Industries/Kawasaki_Heavy_Industries-Logo.wine.png",
  "Beats": "https://dl.svgcdn.com/png/logos/beats-800.png",
  "Prada": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Prada-Logo.svg",
  "Vivo": "https://upload.wikimedia.org/wikipedia/commons/e/e5/Vivo_mobile_logo.png",
  "Olay": "https://upload.wikimedia.org/wikipedia/commons/5/57/Olay.png",
  "Vaseline": "https://upload.wikimedia.org/wikipedia/commons/6/6c/Vaseline_new_logo.png",
  "Essence": "https://logonoid.com/images/essence-logo.png",
  "Off White": "https://logos-world.net/wp-content/uploads/2021/09/Off-White-Logo.png",
  "IWC": "https://logos-world.net/wp-content/uploads/2024/10/IWC-Logo.png",
  "Realme": "https://upload.wikimedia.org/wikipedia/commons/9/91/Realme_logo.png",
  "MotoGP": "https://dl.svgcdn.com/png/cbi/motogp-800.png",
};

function getBrandLogo(brand: string): string | null {
  return brandLogos[brand] || null;
}

export default function BrandsPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading, error } = useSelector((s: RootState) => s.products);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (items.length === 0) dispatch(fetchProducts());
  }, [dispatch, items.length]);

  const brands = useMemo(() => {
    const map = new Map<string, { count: number; totalPrice: number; totalRating: number }>();
    items.forEach((p) => {
      const b = p.brand || "Unknown";
      const entry = map.get(b) ?? { count: 0, totalPrice: 0, totalRating: 0 };
      entry.count++;
      entry.totalPrice += p.price;
      entry.totalRating += p.rating;
      map.set(b, entry);
    });
    return Array.from(map.entries())
      .map(([brand, data]) => ({
        brand,
        count: data.count,
        avgPrice: data.totalPrice / data.count,
        avgRating: data.totalRating / data.count,
        logo: getBrandLogo(brand),
      }))
      .sort((a, b) => b.count - a.count);
  }, [items]);

  const filteredBrands = useMemo(
    () => brands.filter((b) => b.brand.toLowerCase().includes(search.toLowerCase())),
    [brands, search]
  );

  const brandProducts = useMemo(
    () => (selectedBrand ? items.filter((p) => p.brand === selectedBrand) : []),
    [selectedBrand, items]
  );

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", p: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 4, textAlign: "center", color: "error.main" }}>{error}</Box>
    );
  }

  // Detail view
  if (selectedBrand) {
    return (
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5, width: "100%" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Button
            startIcon={<ArrowBack />}
            onClick={() => setSelectedBrand(null)}
            sx={{ color: "var(--text-secondary)", fontSize: "14px", minWidth: 0, p: 0 }}
          />
          <Box sx={{ width: 40, height: 40, borderRadius: "10px", bgcolor: "var(--bg-hover)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", border: "1px solid #F3F4F6", flexShrink: 0 }}>
            {(() => { const logo = brands.find((b) => b.brand === selectedBrand)?.logo; return logo ? <img src={logo} alt={selectedBrand} referrerPolicy="no-referrer" style={{ width: "100%", height: "100%", objectFit: "contain" }} /> : <Typography sx={{ fontSize: "16px", fontWeight: 700, color: getColor(selectedBrand) }}>{selectedBrand[0]}</Typography>; })()}
          </Box>
          <Typography sx={{ fontSize: "22px", fontWeight: 700, color: "var(--text-primary)" }}>
            {selectedBrand}
          </Typography>
          <Chip label={`${brandProducts.length} products`} size="small" sx={{ bgcolor: "#EAF8E7", color: "#4EA674", fontWeight: 600, fontSize: "12px" }} />
        </Box>

        <Paper sx={{ borderRadius: "12px", boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.2)", overflow: "hidden" }}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: "var(--bg-hover)" }}>
                  {["Product", "Price", "Rating", "Stock", "Category"].map((col) => (
                    <TableCell key={col} sx={{ fontSize: "12px", color: "var(--text-secondary)", fontWeight: 600, borderBottom: "1px solid #E5E7EB", py: 1.5, whiteSpace: "nowrap" }}>
                      {col}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {brandProducts.map((p) => (
                  <TableRow key={p.id} sx={{ "&:hover": { bgcolor: "var(--bg-hover)" }, transition: "background-color 0.15s" }}>
                    <TableCell sx={{ fontSize: "14px", color: "var(--text-primary)", fontWeight: 600, py: 1.5, borderBottom: "1px solid #F3F4F6" }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                        <Box sx={{ width: 40, height: 40, borderRadius: "10px", bgcolor: "var(--bg-subtle)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: 0 }}>
                          <img src={p.thumbnail} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                        </Box>
                        <Box>
                          <Typography sx={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>{p.title}</Typography>
                          <Typography sx={{ fontSize: "12px", color: "var(--text-muted)" }}>#{p.id}</Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ fontSize: "14px", color: "var(--text-primary)", fontWeight: 700, py: 1.5, borderBottom: "1px solid #F3F4F6" }}>
                      ${p.price.toFixed(2)}
                    </TableCell>
                    <TableCell sx={{ py: 1.5, borderBottom: "1px solid #F3F4F6" }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <Rating value={p.rating} precision={0.1} readOnly size="small" />
                        <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)" }}>({p.rating.toFixed(1)})</Typography>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ fontSize: "14px", color: "var(--text-primary)", py: 1.5, borderBottom: "1px solid #F3F4F6" }}>
                      <Chip label={p.stock} size="small" sx={{ bgcolor: p.stock > 0 ? "#E8F9EE" : "#FFEBEE", color: p.stock > 0 ? "#21C45D" : "#EF4343", fontWeight: 600, fontSize: "12px" }} />
                    </TableCell>
                    <TableCell sx={{ fontSize: "14px", color: "var(--text-secondary)", py: 1.5, borderBottom: "1px solid #F3F4F6" }}>
                      {p.category}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Box>
    );
  }

  // Grid view
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5, width: "100%" }}>
      {/* Header */}
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1.5 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Typography sx={{ fontSize: "22px", fontWeight: 700, color: "var(--text-primary)" }}>
            Brands
          </Typography>
          <Chip label={`${brands.length} brands`} size="small" sx={{ bgcolor: "#EAF8E7", color: "#4EA674", fontWeight: 600, fontSize: "12px" }} />
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, bgcolor: "var(--bg-paper)", borderRadius: "50px", px: 1.5, py: 0.5, boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.08)" }}>
          <Search sx={{ fontSize: 18, color: "var(--text-secondary)" }} />
          <InputBase
            placeholder="Search brands..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ fontSize: "13px", color: "var(--text-secondary)", flex: 1, minWidth: 160 }}
          />
        </Box>
      </Box>

      {/* Brand Cards Grid */}
      {filteredBrands.length === 0 ? (
        <Box sx={{ p: 6, textAlign: "center" }}>
          <Typography sx={{ fontSize: "15px", color: "var(--text-secondary)" }}>No brands found</Typography>
        </Box>
      ) : (
        <Grid container spacing={2}>
          {filteredBrands.map((b) => {
            const color = getColor(b.brand);
            const maxCount = filteredBrands[0]?.count || 1;
            const barWidth = (b.count / maxCount) * 100;
            return (
              <Grid key={b.brand} size={{ xs: 12, sm: 6, lg: 4 }}>
                <Paper
                  onClick={() => { setSelectedBrand(b.brand); setSearch(""); }}
                  sx={{
                    p: 2.5,
                    borderRadius: "12px",
                    boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.2)",
                    cursor: "pointer",
                    transition: "all 0.25s ease",
                    position: "relative",
                    overflow: "hidden",
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "4px",
                      height: "100%",
                      bgcolor: color,
                      transition: "width 0.25s ease",
                    },
                    "&:hover": {
                      boxShadow: `0px 6px 20px ${color}22`,
                      transform: "translateY(-3px)",
                      "&::before": { width: "6px" },
                    },
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
                    <Box sx={{ width: 48, height: 48, borderRadius: "10px", bgcolor: "var(--bg-hover)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", border: "1px solid #F3F4F6", flexShrink: 0 }}>
                      {b.logo ? <img src={b.logo} alt={b.brand} referrerPolicy="no-referrer" style={{ width: "100%", height: "100%", objectFit: "contain" }} /> : <Typography sx={{ fontSize: "20px", fontWeight: 700, color }}>{b.brand[0]}</Typography>}
                    </Box>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography sx={{ fontSize: "16px", fontWeight: 700, color: "var(--text-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {b.brand}
                      </Typography>
                      <Typography sx={{ fontSize: "12px", color: "var(--text-muted)" }}>
                        {b.count} product{b.count !== 1 ? "s" : ""}
                      </Typography>
                    </Box>
                  </Box>

                  {/* Product count bar */}
                  <Box sx={{ width: "100%", height: 4, bgcolor: "var(--bg-subtle)", borderRadius: "4px", mb: 2, overflow: "hidden" }}>
                    <Box sx={{ width: `${barWidth}%`, height: "100%", bgcolor: color, borderRadius: "4px", transition: "width 0.5s ease" }} />
                  </Box>

                  <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                        <AttachMoney sx={{ fontSize: 15, color: "var(--text-secondary)" }} />
                        <Typography sx={{ fontSize: "13px", color: "var(--text-secondary)" }}>Avg Price</Typography>
                      </Box>
                      <Typography sx={{ fontSize: "15px", fontWeight: 700, color: "var(--text-primary)" }}>
                        ${b.avgPrice.toFixed(2)}
                      </Typography>
                    </Box>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                        <Star sx={{ fontSize: 15, color: "#F59F0A" }} />
                        <Typography sx={{ fontSize: "13px", color: "var(--text-secondary)" }}>Rating</Typography>
                      </Box>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <Rating value={b.avgRating} precision={0.1} readOnly size="small" />
                        <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)" }}>({b.avgRating.toFixed(1)})</Typography>
                      </Box>
                    </Box>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                        <Inventory2 sx={{ fontSize: 15, color: "#6467F2" }} />
                        <Typography sx={{ fontSize: "13px", color: "var(--text-secondary)" }}>Products</Typography>
                      </Box>
                      <Typography sx={{ fontSize: "15px", fontWeight: 700, color: "var(--text-primary)" }}>
                        {b.count}
                      </Typography>
                    </Box>
                  </Box>
                </Paper>
              </Grid>
            );
          })}
        </Grid>
      )}
    </Box>
  );
}
