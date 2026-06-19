"use client";
import { useEffect, useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Box, Typography, Chip, CircularProgress, Button, Grid, Avatar,
  Rating, Divider, IconButton, Dialog, DialogTitle, DialogContent,
  DialogContentText, DialogActions,
} from "@mui/material";
import { ArrowBack, LocalShipping, Verified, AssignmentReturn, Delete, Edit } from "@mui/icons-material";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../../lib/store";
import { fetchSingleProduct, deleteProduct } from "../../lib/productsSlice";

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { items, singleProduct, singleLoading, singleError } = useSelector(
    (s: RootState) => s.products
  );
  const [selectedImage, setSelectedImage] = useState(0);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const numericId = Number(id);

  const localProduct = useMemo(
    () => items.find((p) => p.id === numericId) ?? null,
    [items, numericId]
  );

  useEffect(() => {
    if (id && !localProduct) dispatch(fetchSingleProduct(Number(id)));
  }, [id, localProduct, dispatch]);

  const p = localProduct ?? singleProduct;

  if (singleLoading && !p) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", p: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!p) {
    return (
      <Box sx={{ p: 4, textAlign: "center", color: "error.main" }}>
        {singleError || "Product not found"}
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3, width: "100%" }}>
      {/* Back button */}
      <Button
        startIcon={<ArrowBack />}
        onClick={() => router.back()}
        sx={{ alignSelf: "flex-start", color: "var(--text-secondary)", fontSize: "14px" }}
      >
        Back
      </Button>

      <Grid container spacing={3}>
        {/* Left — Images */}
        <Grid size={{ xs: 12, md: 5 }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Box
              sx={{
                width: "100%",
                aspectRatio: "1 / 1",
                borderRadius: "12px",
                overflow: "hidden",
                bgcolor: "var(--bg-hover)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid #E5E7EB",
              }}
            >
              <img
                src={p.images?.[selectedImage] || p.thumbnail || ""}
                alt={p.title}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const img = e.target as HTMLImageElement;
                  if (!img.dataset.proxied && img.src) {
                    img.dataset.proxied = "1";
                    img.src = `/api/proxy-image?url=${encodeURIComponent(img.src)}`;
                  }
                }}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </Box>
            {p.images && p.images.length > 1 && (
              <Box sx={{ display: "flex", gap: 1, overflowX: "auto" }}>
                {p.images.map((img, i) => (
                  <Box
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    sx={{
                      width: 64,
                      height: 64,
                      borderRadius: "8px",
                      overflow: "hidden",
                      cursor: "pointer",
                      border: selectedImage === i ? "2px solid #4EA674" : "2px solid transparent",
                      bgcolor: "var(--bg-subtle)",
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src={img || ""}
                      alt=""
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        const img = e.target as HTMLImageElement;
                        if (!img.dataset.proxied && img.src) {
                          img.dataset.proxied = "1";
                          img.src = `/api/proxy-image?url=${encodeURIComponent(img.src)}`;
                        }
                      }}
                      style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    />
                  </Box>
                ))}
              </Box>
            )}
          </Box>
        </Grid>

        {/* Right — Info */}
        <Grid size={{ xs: 12, md: 7 }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {/* Title & Category */}
            <Box>
              <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: 0.5 }}>
                {p.category}
              </Typography>
              <Typography sx={{ fontSize: "24px", fontWeight: 700, color: "var(--text-primary)" }}>
                {p.title}
              </Typography>
            </Box>

            {/* Rating & Brand */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <Rating value={p.rating} precision={0.1} readOnly size="small" />
                <Typography sx={{ fontSize: "13px", color: "var(--text-secondary)" }}>
                  ({p.rating.toFixed(1)})
                </Typography>
              </Box>
              <Chip label={p.brand} size="small" sx={{ bgcolor: "#EAF8E7", color: "#4EA674", fontWeight: 600, fontSize: "12px" }} />
            </Box>

            {/* Price & Discount */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Typography sx={{ fontSize: "28px", fontWeight: 700, color: "var(--text-primary)" }}>
                ${p.price.toFixed(2)}
              </Typography>
              {p.discountPercentage > 0 && (
                <Chip
                  label={`-${p.discountPercentage.toFixed(1)}%`}
                  size="small"
                  sx={{ bgcolor: "#FEF2F2", color: "#EF4343", fontWeight: 700, fontSize: "12px" }}
                />
              )}
            </Box>

            {/* Stock Status */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Box
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  bgcolor: p.stock > 0 ? "#21C45D" : "#EF4343",
                }}
              />
              <Typography sx={{ fontSize: "14px", color: p.stock > 0 ? "#21C45D" : "#EF4343", fontWeight: 600 }}>
                {p.availabilityStatus} ({p.stock} units)
              </Typography>
            </Box>

            {/* SKU / Min Order */}
            <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
              <Box>
                <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)" }}>SKU</Typography>
                <Typography sx={{ fontSize: "14px", color: "var(--text-primary)", fontWeight: 600 }}>{p.sku}</Typography>
              </Box>
              <Box>
                <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)" }}>Min Order</Typography>
                <Typography sx={{ fontSize: "14px", color: "var(--text-primary)", fontWeight: 600 }}>{p.minimumOrderQuantity}</Typography>
              </Box>
              <Box>
                <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)" }}>Weight</Typography>
                <Typography sx={{ fontSize: "14px", color: "var(--text-primary)", fontWeight: 600 }}>{p.weight} g</Typography>
              </Box>
            </Box>

            <Divider />

            {/* Description */}
            <Box>
              <Typography sx={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)", mb: 0.5 }}>
                Description
              </Typography>
              <Typography sx={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.7 }}>
                {p.description}
              </Typography>
            </Box>

            {/* Tags */}
            {p.tags.length > 0 && (
              <Box sx={{ display: "flex", gap: 0.75, flexWrap: "wrap" }}>
                {p.tags.map((tag) => (
                  <Chip key={tag} label={tag} size="small" sx={{ bgcolor: "var(--bg-subtle)", color: "var(--text-secondary)", fontSize: "12px" }} />
                ))}
              </Box>
            )}

            <Divider />

            {/* Shipping / Warranty / Return Policy */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <LocalShipping sx={{ fontSize: 18, color: "#4EA674" }} />
                <Typography sx={{ fontSize: "13px", color: "var(--text-secondary)" }}>{p.shippingInformation}</Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Verified sx={{ fontSize: 18, color: "#4EA674" }} />
                <Typography sx={{ fontSize: "13px", color: "var(--text-secondary)" }}>{p.warrantyInformation}</Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <AssignmentReturn sx={{ fontSize: 18, color: "#4EA674" }} />
                <Typography sx={{ fontSize: "13px", color: "var(--text-secondary)" }}>{p.returnPolicy}</Typography>
              </Box>
            </Box>
          </Box>
        </Grid>
      </Grid>

      {/* Dimensions */}
      <Box sx={{ bgcolor: "var(--bg-paper)", p: 2.5, borderRadius: "12px", boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.08)" }}>
        <Typography sx={{ fontSize: "16px", fontWeight: 600, color: "var(--text-primary)", mb: 1.5 }}>
          Dimensions
        </Typography>
        <Grid container spacing={2}>
          {[
            { label: "Width", value: `${p.dimensions.width} cm` },
            { label: "Height", value: `${p.dimensions.height} cm` },
            { label: "Depth", value: `${p.dimensions.depth} cm` },
          ].map((d) => (
            <Grid key={d.label} size={{ xs: 4 }}>
              <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)" }}>{d.label}</Typography>
              <Typography sx={{ fontSize: "18px", fontWeight: 700, color: "var(--text-primary)" }}>{d.value}</Typography>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Reviews */}
      <Box sx={{ bgcolor: "var(--bg-paper)", p: 2.5, borderRadius: "12px", boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.08)" }}>
        <Typography sx={{ fontSize: "16px", fontWeight: 600, color: "var(--text-primary)", mb: 2 }}>
          Reviews ({p.reviews.length})
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {p.reviews.map((r, i) => (
            <Box key={i}>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <Box sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
                  <Avatar sx={{ width: 32, height: 32, bgcolor: "#4EA674", fontSize: "13px", fontWeight: 700 }}>
                    {r.reviewerName.charAt(0)}
                  </Avatar>
                  <Box>
                    <Typography sx={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>
                      {r.reviewerName}
                    </Typography>
                    <Typography sx={{ fontSize: "12px", color: "var(--text-muted)" }}>
                      {new Date(r.date).toLocaleDateString()}
                    </Typography>
                  </Box>
                </Box>
                <Rating value={r.rating} readOnly size="small" />
              </Box>
              <Typography sx={{ fontSize: "14px", color: "var(--text-secondary)", mt: 0.5, ml: 6 }}>
                {r.comment}
              </Typography>
              {i < p.reviews.length - 1 && <Divider sx={{ mt: 2 }} />}
            </Box>
          ))}
        </Box>
      </Box>

      {/* Meta */}
      <Box sx={{ bgcolor: "var(--bg-paper)", p: 2.5, borderRadius: "12px", boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.08)" }}>
        <Typography sx={{ fontSize: "16px", fontWeight: 600, color: "var(--text-primary)", mb: 1.5 }}>
          Product Info
        </Typography>
        <Grid container spacing={2}>
          <Grid size={{ xs: 6, sm: 3 }}>
            <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)" }}>Barcode</Typography>
            <Typography sx={{ fontSize: "14px", color: "var(--text-primary)", fontWeight: 600 }}>{p.meta.barcode}</Typography>
          </Grid>
          <Grid size={{ xs: 6, sm: 3 }}>
            <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)" }}>Created</Typography>
            <Typography sx={{ fontSize: "14px", color: "var(--text-primary)", fontWeight: 600 }}>
              {new Date(p.meta.createdAt).toLocaleDateString()}
            </Typography>
          </Grid>
          <Grid size={{ xs: 6, sm: 3 }}>
            <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)" }}>Updated</Typography>
            <Typography sx={{ fontSize: "14px", color: "var(--text-primary)", fontWeight: 600 }}>
              {new Date(p.meta.updatedAt).toLocaleDateString()}
            </Typography>
          </Grid>
        </Grid>
      </Box>

      {/* Actions */}
      <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1.5 }}>
        <Button
          variant="outlined"
          startIcon={<Edit />}
          onClick={() => router.push(`/product/${numericId}/edit`)}
          sx={{ borderRadius: "8px", color: "#4EA674", borderColor: "#4EA674" }}
        >
          Edit Product
        </Button>
        <Button
          variant="outlined"
          color="error"
          startIcon={<Delete />}
          onClick={() => setDeleteDialogOpen(true)}
          sx={{ borderRadius: "8px", borderColor: "#EF4343", color: "#EF4343" }}
        >
          Delete Product
        </Button>
      </Box>

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Delete this product?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete "{p.title}"? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)} sx={{ color: "var(--text-secondary)" }}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              setDeleteDialogOpen(false);
              dispatch(deleteProduct(numericId));
              router.push("/products");
            }}
            color="error"
            variant="contained"
            sx={{ borderRadius: "8px" }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
