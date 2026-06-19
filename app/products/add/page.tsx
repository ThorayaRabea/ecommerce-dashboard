"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { Box, Typography, Button, Chip } from "@mui/material";
import { ArrowLeft, CheckCircle } from "lucide-react";
import type { AppDispatch, RootState } from "../../lib/store";
import { fetchCategoryList } from "../../lib/productsSlice";
import ProductsAddForm from "@/app/_components/ProductsAddForm";

export default function AddProductPage() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { categoryList } = useSelector((s: RootState) => s.products);

  useEffect(() => {
    if (categoryList.length === 0) dispatch(fetchCategoryList());
  }, [dispatch, categoryList.length]);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3, width: "100%", maxWidth: 800, mx: "auto" }}>
      <Button
        startIcon={<ArrowLeft size={16} />}
        onClick={() => router.back()}
        sx={{ alignSelf: "flex-start", color: "var(--text-secondary)", fontSize: "14px" }}
      >
        Back
      </Button>

      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Box>
          <Typography sx={{ fontSize: "22px", fontWeight: 700, color: "var(--text-primary)" }}>
            Add New Product
          </Typography>
          <Typography sx={{ fontSize: "13px", color: "var(--text-muted)" }}>
            Fill in the details below to create a new product.
          </Typography>
        </Box>
        <Chip
          icon={<CheckCircle size={14} />}
          label="Draft"
          size="small"
          sx={{ bgcolor: "var(--bg-subtle)", color: "var(--text-secondary)", fontWeight: 600, fontSize: "12px" }}
        />
      </Box>

      <ProductsAddForm />
    </Box>
  );
}
