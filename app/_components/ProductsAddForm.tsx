"use client";

import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import {
  Box, Button, TextField, MenuItem, Typography, Grid,
  CircularProgress, Alert,
} from "@mui/material";
import type { AppDispatch, RootState } from "../lib/store";
import { addProduct, updateProduct } from "../lib/productsSlice";
import type { Product } from "@/interfaces/home";

interface FormValues {
  title: string;
  description: string;
  price: string;
  discountPercentage: string;
  category: string;
  brand: string;
  stock: string;
  tags: string;
  sku: string;
  weight: string;
  width: string;
  height: string;
  depth: string;
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  returnPolicy: string;
  minimumOrderQuantity: string;
  thumbnail: string;
  barcode: string;
}

const FALLBACK_IMAGES: Record<string, string> = {
  beauty: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop",
  fragrances: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop",
  furniture: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop",
  groceries: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop",
  "home-decoration": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
  "kitchen-accessories": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop",
  laptops: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop",
  "mens-shirts": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=400&fit=crop",
  "mens-shoes": "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop",
  "mens-watches": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=400&fit=crop",
  "mobile-accessories": "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop",
  motorcycles: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=400&h=400&fit=crop",
  "skin-care": "https://images.unsplash.com/photo-1570194065650-d99fb4b38e34?w=400&h=400&fit=crop",
  smartphones: "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=400&h=400&fit=crop",
  "sports-accessories": "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=400&h=400&fit=crop",
  sunglasses: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
  tablets: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&h=400&fit=crop",
  tops: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&h=400&fit=crop",
  vehicle: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=400&fit=crop",
  "womens-bags": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop",
  "womens-dresses": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop",
  "womens-jewellery": "https://images.unsplash.com/photo-1515562141589-677c85d3a2c5?w=400&h=400&fit=crop",
  "womens-shoes": "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=400&fit=crop",
  "womens-watches": "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&h=400&fit=crop",
};

async function searchImage(title: string, category: string): Promise<string> {
  const fallback = FALLBACK_IMAGES[category] || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop";
  try {
    const res = await fetch(`/api/image?q=${encodeURIComponent(title)}`);
    if (!res.ok) return fallback;
    const data = await res.json();
    return data.url || fallback;
  } catch {
    return fallback;
  }
}

const availabilityOptions = [
  "In Stock",
  "Low Stock",
  "Out of Stock",
];

export default function ProductsAddForm({ product }: { product?: Product }) {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { categoryList } = useSelector((s: RootState) => s.products);

  const isEdit = !!product;

  const formik = useFormik<FormValues>({
    initialValues: product
      ? {
          title: product.title,
          description: product.description,
          price: String(product.price),
          discountPercentage: String(product.discountPercentage),
          category: product.category,
          brand: product.brand,
          stock: String(product.stock),
          tags: Array.isArray(product.tags) ? product.tags.join(", ") : "",
          sku: product.sku,
          weight: String(product.weight),
          width: String(product.dimensions.width),
          height: String(product.dimensions.height),
          depth: String(product.dimensions.depth),
          warrantyInformation: product.warrantyInformation,
          shippingInformation: product.shippingInformation,
          availabilityStatus: product.availabilityStatus,
          returnPolicy: product.returnPolicy,
          minimumOrderQuantity: String(product.minimumOrderQuantity),
          thumbnail: product.thumbnail,
          barcode: product.meta.barcode,
        }
      : {
          title: "",
          description: "",
          price: "",
          discountPercentage: "",
          category: "",
          brand: "",
          stock: "",
          tags: "",
          sku: "",
          weight: "",
          width: "",
          height: "",
          depth: "",
          warrantyInformation: "",
          shippingInformation: "",
          availabilityStatus: "In Stock",
          returnPolicy: "",
          minimumOrderQuantity: "",
          thumbnail: "",
          barcode: "",
        },
    onSubmit: async (values, { setSubmitting, setStatus }) => {
      setStatus(undefined);
      try {
        const thumbnail = values.thumbnail || (isEdit ? product!.thumbnail : await searchImage(values.title, values.category));
        const payload = {
          title: values.title,
          description: values.description,
          price: Number(values.price) || 0,
          discountPercentage: Number(values.discountPercentage) || 0,
          category: values.category || "beauty",
          brand: values.brand || "Generic",
          stock: Number(values.stock) || 0,
          tags: values.tags ? values.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
          sku: values.sku || `SKU-${Date.now()}`,
          weight: Number(values.weight) || 0,
          dimensions: {
            width: Number(values.width) || 0,
            height: Number(values.height) || 0,
            depth: Number(values.depth) || 0,
          },
          warrantyInformation: values.warrantyInformation || "",
          shippingInformation: values.shippingInformation || "",
          availabilityStatus: values.availabilityStatus || "In Stock",
          returnPolicy: values.returnPolicy || "",
          minimumOrderQuantity: Number(values.minimumOrderQuantity) || 0,
          thumbnail,
          images: [thumbnail],
        };

        if (isEdit) {
          await dispatch(updateProduct({ id: product!.id, product: payload })).unwrap();
          router.push(`/product/${product!.id}`);
        } else {
          await dispatch(addProduct({
            ...payload,
            meta: {
              barcode: values.barcode || "",
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
              qrCode: "",
            },
          })).unwrap();
          router.push("/products");
        }
      } catch {
        setStatus(`Failed to ${isEdit ? "update" : "add"} product. Please try again.`);
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <Box
      component="form"
      onSubmit={formik.handleSubmit}
      sx={{ display: "flex", flexDirection: "column", gap: 3, width: "100%", maxWidth: 800, mx: "auto" }}
    >
      {/* Section: Product Details */}
      <Box sx={{ bgcolor: "var(--bg-paper)", p: 3, borderRadius: "12px", boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.08)" }}>
        <Typography sx={{ fontSize: "16px", fontWeight: 600, color: "var(--text-primary)", mb: 2 }}>
          Product Details
        </Typography>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12 }}>
            <TextField
              label="Product Title"
              required
              name="title"
              value={formik.values.title}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.title && Boolean(formik.errors.title)}
              helperText={formik.touched.title && formik.errors.title}
              fullWidth
              size="small"
              placeholder="e.g. Wireless Bluetooth Headphones"
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <TextField
              label="Description"
              name="description"
              value={formik.values.description}
              onChange={formik.handleChange}
              fullWidth
              size="small"
              multiline
              rows={3}
              placeholder="Describe the product features, condition, and highlights..."
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField
              label="Price ($)"
              type="number"
              name="price"
              value={formik.values.price}
              onChange={formik.handleChange}
              fullWidth
              size="small"
              placeholder="0.00"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField
              label="Discount (%)"
              type="number"
              name="discountPercentage"
              value={formik.values.discountPercentage}
              onChange={formik.handleChange}
              fullWidth
              size="small"
              placeholder="e.g. 10.5"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField
              label="Stock"
              type="number"
              name="stock"
              value={formik.values.stock}
              onChange={formik.handleChange}
              fullWidth
              size="small"
              placeholder="0"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Category"
              select
              name="category"
              value={formik.values.category}
              onChange={formik.handleChange}
              fullWidth
              size="small"
            >
              {categoryList.map((c) => (
                <MenuItem key={c} value={c}>
                  {c.charAt(0).toUpperCase() + c.slice(1).replace(/-/g, " ")}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Brand"
              name="brand"
              value={formik.values.brand}
              onChange={formik.handleChange}
              fullWidth
              size="small"
              placeholder="e.g. Apple, Samsung, Sony"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Tags (comma separated)"
              name="tags"
              value={formik.values.tags}
              onChange={formik.handleChange}
              fullWidth
              size="small"
              placeholder="e.g. beauty, mascara, organic"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="SKU"
              name="sku"
              value={formik.values.sku}
              onChange={formik.handleChange}
              fullWidth
              size="small"
              placeholder="e.g. BEA-ESS-001"
            />
          </Grid>
        </Grid>
      </Box>

      {/* Section: Pricing & Inventory */}
      <Box sx={{ bgcolor: "var(--bg-paper)", p: 3, borderRadius: "12px", boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.08)" }}>
        <Typography sx={{ fontSize: "16px", fontWeight: 600, color: "var(--text-primary)", mb: 2 }}>
          Pricing & Inventory
        </Typography>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField
              label="Weight (g)"
              type="number"
              name="weight"
              value={formik.values.weight}
              onChange={formik.handleChange}
              fullWidth
              size="small"
              placeholder="0"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField
              label="Min Order Quantity"
              type="number"
              name="minimumOrderQuantity"
              value={formik.values.minimumOrderQuantity}
              onChange={formik.handleChange}
              fullWidth
              size="small"
              placeholder="1"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField
              label="Availability"
              select
              name="availabilityStatus"
              value={formik.values.availabilityStatus}
              onChange={formik.handleChange}
              fullWidth
              size="small"
            >
              {availabilityOptions.map((opt) => (
                <MenuItem key={opt} value={opt}>{opt}</MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>
      </Box>

      {/* Section: Dimensions */}
      <Box sx={{ bgcolor: "var(--bg-paper)", p: 3, borderRadius: "12px", boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.08)" }}>
        <Typography sx={{ fontSize: "16px", fontWeight: 600, color: "var(--text-primary)", mb: 2 }}>
          Dimensions (cm)
        </Typography>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField
              label="Width"
              type="number"
              name="width"
              value={formik.values.width}
              onChange={formik.handleChange}
              fullWidth
              size="small"
              placeholder="0"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField
              label="Height"
              type="number"
              name="height"
              value={formik.values.height}
              onChange={formik.handleChange}
              fullWidth
              size="small"
              placeholder="0"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField
              label="Depth"
              type="number"
              name="depth"
              value={formik.values.depth}
              onChange={formik.handleChange}
              fullWidth
              size="small"
              placeholder="0"
            />
          </Grid>
        </Grid>
      </Box>

      {/* Section: Shipping & Policy */}
      <Box sx={{ bgcolor: "var(--bg-paper)", p: 3, borderRadius: "12px", boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.08)" }}>
        <Typography sx={{ fontSize: "16px", fontWeight: 600, color: "var(--text-primary)", mb: 2 }}>
          Shipping & Policy
        </Typography>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12 }}>
            <TextField
              label="Shipping Information"
              name="shippingInformation"
              value={formik.values.shippingInformation}
              onChange={formik.handleChange}
              fullWidth
              size="small"
              placeholder="e.g. Ships in 3-5 business days"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Warranty Information"
              name="warrantyInformation"
              value={formik.values.warrantyInformation}
              onChange={formik.handleChange}
              fullWidth
              size="small"
              placeholder="e.g. 1 year warranty"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Return Policy"
              name="returnPolicy"
              value={formik.values.returnPolicy}
              onChange={formik.handleChange}
              fullWidth
              size="small"
              placeholder="e.g. 30 day return policy"
            />
          </Grid>
        </Grid>
      </Box>

      {/* Section: Media & Identifiers */}
      <Box sx={{ bgcolor: "var(--bg-paper)", p: 3, borderRadius: "12px", boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.08)" }}>
        <Typography sx={{ fontSize: "16px", fontWeight: 600, color: "var(--text-primary)", mb: 2 }}>
          Media & Identifiers
        </Typography>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Thumbnail URL"
              name="thumbnail"
              value={formik.values.thumbnail}
              onChange={formik.handleChange}
              fullWidth
              size="small"
              placeholder="https://example.com/image.jpg"
              helperText="Must be a direct image link (jpg/png/webp). Product page URLs will not work."
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Barcode"
              name="barcode"
              value={formik.values.barcode}
              onChange={formik.handleChange}
              fullWidth
              size="small"
              placeholder="e.g. 5784719087687"
            />
          </Grid>
        </Grid>
      </Box>

      {formik.status && (
        <Alert severity="error" onClose={() => formik.setStatus(undefined)}>
          {formik.status}
        </Alert>
      )}

      <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1.5 }}>
        <Button
          variant="outlined"
          onClick={() => router.back()}
          sx={{ borderRadius: "8px", color: "var(--text-secondary)", borderColor: "var(--border)" }}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="contained"
          disabled={formik.isSubmitting}
          sx={{
            bgcolor: "#4EA674",
            borderRadius: "8px",
            "&:hover": { bgcolor: "#3d8f63" },
            minWidth: 140,
          }}
        >
          {formik.isSubmitting ? <CircularProgress size={20} sx={{ color: "white" }} /> : isEdit ? "Update Product" : "Add Product"}
        </Button>
      </Box>
    </Box>
  );
}
