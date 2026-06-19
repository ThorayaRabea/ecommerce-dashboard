"use client";

import { useParams, useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import type { RootState } from "../../lib/store";
import {
  Box, Typography, Button, Chip, Divider, Grid, Paper, Avatar, Rating,
} from "@mui/material";
import {
  ArrowBack, CheckCircle, Cancel, Schedule, LocalShipping, Verified, AssignmentReturn,
} from "@mui/icons-material";
import type { Product } from "@/interfaces/home";

const deliveryStatuses = ["Delivered", "Pending", "Shipped", "Cancelled"] as const;
type DeliveryStatus = typeof deliveryStatuses[number];
type PaymentStatus = "Paid" | "Unpaid";

const statusIcon: Record<DeliveryStatus, React.ReactNode> = {
  Delivered: <CheckCircle sx={{ fontSize: 48, color: "#21C45D" }} />,
  Pending: <Schedule sx={{ fontSize: 48, color: "#F59F0A" }} />,
  Shipped: <LocalShipping sx={{ fontSize: 48, color: "var(--text-primary)" }} />,
  Cancelled: <Cancel sx={{ fontSize: 48, color: "#EF4343" }} />,
};

const statusBg: Record<DeliveryStatus, string> = {
  Delivered: "#E8F9EE",
  Pending: "#FFF3E0",
  Shipped: "var(--bg-subtle)",
  Cancelled: "#FFEBEE",
};

const deliveryColor: Record<DeliveryStatus, string> = {
  Delivered: "#21C45D",
  Pending: "#F59F0A",
  Shipped: "var(--text-primary)",
  Cancelled: "#EF4343",
};

const paymentColor: Record<PaymentStatus, string> = {
  Paid: "#21C45D",
  Unpaid: "#EF4343",
};

function toOrderRow(p: Product, index: number) {
  const status = deliveryStatuses[index % deliveryStatuses.length];
  const payment: PaymentStatus = index % 2 === 0 ? "Paid" : "Unpaid";
  return {
    id: `#${(6542 + index * 137).toString().slice(0, 4)}`,
    productId: p.id,
    title: p.title,
    thumbnail: p.thumbnail,
    date: `${String(1 + (index % 4)).padStart(2, "0")} Oct | ${String(8 + (index * 17) % 10).padStart(2, "0")}:${String((index * 23) % 60).padStart(2, "0")} am`,
    price: p.price,
    payment,
    status,
    description: p.description,
    brand: p.brand,
    category: p.category,
    rating: p.rating,
    stock: p.stock,
    images: p.images,
  };
}

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { items } = useSelector((s: RootState) => s.products);

  const numericId = Number(id);
  const product = items.find((p) => p.id === numericId) ?? null;

  if (!product) {
    return (
      <Box sx={{ p: 6, textAlign: "center" }}>
        <Typography sx={{ fontSize: "18px", color: "#EF4343", fontWeight: 600 }}>
          Order not found
        </Typography>
        <Button onClick={() => router.back()} sx={{ mt: 2, color: "#4EA674" }}>
          Go back
        </Button>
      </Box>
    );
  }

  const productIndex = items.indexOf(product);
  const order = toOrderRow(product, productIndex);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3, width: "100%", maxWidth: 900, mx: "auto", py: 3 }}>
      {/* Back */}
      <Button
        startIcon={<ArrowBack />}
        onClick={() => router.back()}
        sx={{ alignSelf: "flex-start", color: "var(--text-secondary)", fontSize: "14px" }}
      >
        Back
      </Button>

      {/* Title */}
      <Typography sx={{ fontSize: "24px", fontWeight: 700, color: "var(--text-primary)" }}>
        Order Details
      </Typography>

      {/* Status Banner */}
      <Paper
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2.5,
          p: 3,
          borderRadius: "14px",
          bgcolor: statusBg[order.status],
          boxShadow: "0px 1px 4px rgba(0,0,0,0.06)",
        }}
      >
        {statusIcon[order.status]}
        <Box>
          <Typography sx={{ fontSize: "18px", fontWeight: 700, color: "var(--text-primary)" }}>
            {order.status}
          </Typography>
          <Typography sx={{ fontSize: "13px", color: "var(--text-secondary)" }}>
            Order {order.id} — {order.date}
          </Typography>
        </Box>
        <Box sx={{ ml: "auto", textAlign: "right" }}>
          <Typography sx={{ fontSize: "26px", fontWeight: 700, color: "var(--text-primary)" }}>
            ${order.price.toFixed(2)}
          </Typography>
          <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)" }}>Total amount</Typography>
        </Box>
      </Paper>

      {/* Product Image & Info */}
      <Paper sx={{ borderRadius: "14px", boxShadow: "0px 1px 4px rgba(0,0,0,0.06)", overflow: "hidden" }}>
        <Box sx={{ px: 3, py: 2, bgcolor: "var(--bg-hover)", borderBottom: "1px solid #E5E7EB" }}>
          <Typography sx={{ fontSize: "15px", fontWeight: 600, color: "var(--text-primary)" }}>
            Product Information
          </Typography>
        </Box>
        <Box sx={{ p: 3 }}>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, sm: 4 }}>
              <Box
                sx={{
                  width: "100%",
                  aspectRatio: "1",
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
                  src={product.thumbnail || ""}
                  alt={product.title}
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
            </Grid>
            <Grid size={{ xs: 12, sm: 8 }}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                <Box>
                  <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: 0.5 }}>
                    {order.category}
                  </Typography>
                  <Typography sx={{ fontSize: "20px", fontWeight: 700, color: "var(--text-primary)" }}>
                    {order.title}
                  </Typography>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <Rating value={order.rating} precision={0.1} readOnly size="small" />
                    <Typography sx={{ fontSize: "13px", color: "var(--text-secondary)" }}>
                      ({order.rating.toFixed(1)})
                    </Typography>
                  </Box>
                  <Chip label={order.brand} size="small" sx={{ bgcolor: "#EAF8E7", color: "#4EA674", fontWeight: 600, fontSize: "12px" }} />
                </Box>

                <Typography sx={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.7 }}>
                  {order.description}
                </Typography>

                <Box sx={{ display: "flex", gap: 3 }}>
                  <Box>
                    <Typography sx={{ fontSize: "12px", color: "var(--text-muted)" }}>Stock</Typography>
                    <Typography sx={{ fontSize: "15px", color: "var(--text-primary)", fontWeight: 600 }}>{order.stock} units</Typography>
                  </Box>
                  <Box>
                    <Typography sx={{ fontSize: "12px", color: "var(--text-muted)" }}>Price</Typography>
                    <Typography sx={{ fontSize: "15px", color: "var(--text-primary)", fontWeight: 600 }}>${order.price.toFixed(2)}</Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Paper>

      {/* Order Information */}
      <Paper sx={{ borderRadius: "14px", boxShadow: "0px 1px 4px rgba(0,0,0,0.06)", overflow: "hidden" }}>
        <Box sx={{ px: 3, py: 2, bgcolor: "var(--bg-hover)", borderBottom: "1px solid #E5E7EB" }}>
          <Typography sx={{ fontSize: "15px", fontWeight: 600, color: "var(--text-primary)" }}>
            Order Information
          </Typography>
        </Box>
        <Box sx={{ p: 3 }}>
          <Grid container spacing={2}>
            {([
              ["Order ID", order.id],
              ["Product ID", `#${order.productId}`],
              ["Date", order.date],
              ["Payment Status", order.payment],
              ["Delivery Status", order.status],
              ["Total Amount", `$${order.price.toFixed(2)}`],
            ] as const).map(([label, value]) => (
              <Grid key={label} size={{ xs: 12, sm: 6 }}>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 0.25 }}>
                  <Typography sx={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: 500 }}>{label}</Typography>
                  <Typography sx={{ fontSize: "15px", color: "var(--text-primary)", fontWeight: 600 }}>
                    {label === "Payment Status" ? (
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                        <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: paymentColor[value as PaymentStatus] }} />
                        {value}
                      </Box>
                    ) : label === "Delivery Status" ? (
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                        <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: deliveryColor[value as DeliveryStatus] }} />
                        {value}
                      </Box>
                    ) : (
                      value
                    )}
                  </Typography>
                </Box>
                <Divider sx={{ mt: 1.5 }} />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Paper>

      {/* Shipping / Warranty / Return */}
      <Paper sx={{ borderRadius: "14px", boxShadow: "0px 1px 4px rgba(0,0,0,0.06)", overflow: "hidden" }}>
        <Box sx={{ px: 3, py: 2, bgcolor: "var(--bg-hover)", borderBottom: "1px solid #E5E7EB" }}>
          <Typography sx={{ fontSize: "15px", fontWeight: 600, color: "var(--text-primary)" }}>
            Shipping & Policies
          </Typography>
        </Box>
        <Box sx={{ p: 3 }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <LocalShipping sx={{ fontSize: 20, color: "#4EA674" }} />
              <Typography sx={{ fontSize: "14px", color: "var(--text-secondary)" }}>{product.shippingInformation}</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Verified sx={{ fontSize: 20, color: "#4EA674" }} />
              <Typography sx={{ fontSize: "14px", color: "var(--text-secondary)" }}>{product.warrantyInformation}</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <AssignmentReturn sx={{ fontSize: 20, color: "#4EA674" }} />
              <Typography sx={{ fontSize: "14px", color: "var(--text-secondary)" }}>{product.returnPolicy}</Typography>
            </Box>
          </Box>
        </Box>
      </Paper>

      {/* Actions */}
      <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1.5 }}>
        <Button
          variant="outlined"
          onClick={() => router.back()}
          sx={{ borderRadius: "8px", color: "var(--text-secondary)", borderColor: "var(--border)" }}
        >
          Back to List
        </Button>
        <Button
          variant="contained"
          onClick={() => router.push(`/product/${numericId}`)}
          sx={{ borderRadius: "8px", bgcolor: "#4EA674", "&:hover": { bgcolor: "#3d8f63" } }}
        >
          View Product
        </Button>
      </Box>
    </Box>
  );
}
