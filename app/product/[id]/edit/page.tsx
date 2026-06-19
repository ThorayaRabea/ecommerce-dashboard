"use client";

import { useMemo } from "react";
import { useParams } from "next/navigation";
import { Box, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/lib/store";
import ProductsAddForm from "@/app/_components/ProductsAddForm";

export default function EditProductPage() {
  const { id } = useParams<{ id: string }>();
  const numericId = Number(id);
  const { items } = useSelector((s: RootState) => s.products);

  const product = useMemo(
    () => items.find((p) => p.id === numericId) ?? null,
    [items, numericId]
  );

  if (!product) {
    return (
      <Box sx={{ p: 4, textAlign: "center", color: "error.main" }}>
        Product not found
      </Box>
    );
  }

  return (
    <Box sx={{ p: { xs: 2, md: 4 } }}>
      <Typography sx={{ fontSize: "20px", fontWeight: 700, color: "var(--text-primary)", mb: 3 }}>
        Edit Product
      </Typography>
      <ProductsAddForm product={product} />
    </Box>
  );
}
