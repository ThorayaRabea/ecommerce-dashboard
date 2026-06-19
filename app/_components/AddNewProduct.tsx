"use client";
import { useState, useMemo } from "react";
import { Box, Typography, Collapse } from "@mui/material";
import { useSelector } from "react-redux";
import type { RootState } from "../lib/store";
import { AddNewIcon, AddCircleIcon, ChevronRightIcon } from "./icons";
import Link from "next/link";

export default function AddNewProduct() {
  const { items, categoryList, categories: catMeta } = useSelector((s: RootState) => s.products);
  const [showProducts, setShowProducts] = useState(false);

  const fallbackImgs: Record<string, string> = {
    smartphones: "/mobile.png",
    laptops: "/electronic.png",
    furniture: "/home.png",
    "womens-dresses": "/fashion.png",
  };

  const categories = useMemo(() => {
    return categoryList.slice(0, 3).map((name) => {
      const meta = catMeta.find((c) => c.name === name);
      const catItem = items.find((p) => p.category === name);
      const slug = meta?.slug || name.toLowerCase().replace(/\s+/g, "-");
      return {
        name,
        slug,
        img: catItem?.thumbnail || fallbackImgs[slug] || "",
      };
    });
  }, [categoryList, catMeta, items]);

  const products = useMemo(() => {
    return items.slice(0, 3).map((p) => ({
      name: p.title,
      price: `$${p.price.toFixed(2)}`,
      img: p.thumbnail,
    }));
  }, [items]);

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
          Add New Product
        </Typography>
        <Box
          component={Link}
          href="/products/add"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            cursor: "pointer",
            textDecoration: "none",
          }}
        >
          <AddNewIcon />
          <Typography sx={{ fontSize: "14px", color: "#6467F2" }}>
            Add New
          </Typography>
        </Box>
      </Box>

      {/* Categories */}
      <Typography sx={{ fontSize: "14px", color: "var(--text-secondary)" }}>
        Categories
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
        {categories.map((cat) => (
          <Box
            key={cat.name}
            component={Link}
            href={`/category/${cat.slug}`}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              p: 1,
              borderRadius: "8px",
              border: "1px solid #E5E7EB",
              cursor: "pointer",
              textDecoration: "none",
              "&:hover": { bgcolor: "var(--bg-hover)" },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Box
                sx={{
                  width: 46,
                  height: 46,
                  borderRadius: "8px",
                  overflow: "hidden",
                  border: "1px solid #E5E7EB",
                }}
              >
                <img
                  src={cat.img}
                  alt={cat.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </Box>
              <Typography sx={{ fontSize: "18px", color: "#000" }}>
                {cat.name}
              </Typography>
            </Box>
            <ChevronRightIcon />
          </Box>
        ))}
      </Box>

      {/* See more - يفتح الـ products */}
      <Typography
        onClick={() => setShowProducts(!showProducts)}
        sx={{
          fontSize: "14px",
          color: "#6467F2",
          textAlign: "center",
          cursor: "pointer",
          "&:hover": { textDecoration: "underline" },
        }}
      >
        {showProducts ? "See less" : "See more"}
      </Typography>

      {/* Products - بتظهر بعد الضغط */}
      <Collapse in={showProducts} timeout={400}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          <Typography sx={{ fontSize: "14px", color: "var(--text-secondary)" }}>
            Product
          </Typography>

          {products.map((p) => (
            <Box
              key={p.name}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                py: 1,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <Box
                  sx={{
                    width: 46,
                    height: 46,
                    borderRadius: "8px",
                    overflow: "hidden",
                    bgcolor: "var(--bg-subtle)",
                  }}
                >
                  <img
                    src={p.img}
                    alt={p.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                    }}
                  />
                </Box>
                <Box>
                  <Typography sx={{ fontSize: "14px", color: "var(--text-primary)" }}>
                    {p.name}
                  </Typography>
                  <Typography
                    sx={{ fontSize: "12px", color: "#4EA674", fontWeight: 600 }}
                  >
                    {p.price}
                  </Typography>
                </Box>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                  bgcolor: "#4EA674",
                  borderRadius: "50px",
                  px: 1.5,
                  py: 0.5,
                  cursor: "pointer",
                }}
              >
                <AddCircleIcon />
                <Typography
                  sx={{ fontSize: "12px", color: "white", fontWeight: 600 }}
                >
                  Add
                </Typography>
              </Box>
            </Box>
          ))}

          {/* See more products */}
          <Typography
            component={Link}
            href="/products"
            sx={{
              fontSize: "14px",
              color: "#6467F2",
              textAlign: "center",
              cursor: "pointer",
              textDecoration: "none",
              display: "block",
              "&:hover": { textDecoration: "underline" },
            }}
          >
            See more
          </Typography>
        </Box>
      </Collapse>
    </Box>
  );
}
