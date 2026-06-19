"use client";

import { useRouter } from "next/navigation";
import { Box, Typography, Button } from "@mui/material";
import { ArrowLeft } from "lucide-react";
import ProductsGrid from "@/app/_components/ProductsGrid";

export default function AllProductsPage() {
  const router = useRouter();

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3, width: "100%" }}>
      <Button
        startIcon={<ArrowLeft size={16} />}
        onClick={() => router.back()}
        sx={{ alignSelf: "flex-start", color: "var(--text-secondary)", fontSize: "14px" }}
      >
        Back
      </Button>

      <Box>
        <Typography sx={{ fontSize: "22px", fontWeight: 700, color: "var(--text-primary)" }}>
          All Products
        </Typography>
      </Box>

      <ProductsGrid />
    </Box>
  );
}
