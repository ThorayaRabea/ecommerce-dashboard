"use client";

import { useEffect, useState } from "react";
import { Box, Typography, Grid, Snackbar, Alert, CircularProgress } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../lib/store";
import { fetchAdmin, updateAdmin } from "../lib/adminSlice";
import AdminProfileCard from "../_components/AdminProfileCard";
import AdminPasswordForm from "../_components/AdminPasswordForm";
import AdminProfileForm from "../_components/AdminProfileForm";

export default function AdminRolePage() {
  const dispatch = useDispatch<AppDispatch>();
  const { data: admin, loading, saving } = useSelector((s: RootState) => s.admin);
  const [snackbar, setSnackbar] = useState<{ open: boolean; severity: "success" | "error"; message: string }>({
    open: false,
    severity: "success",
    message: "",
  });

  useEffect(() => {
    dispatch(fetchAdmin());
  }, [dispatch]);

  const formatAddress = () => {
    if (!admin?.address) return "";
    const a = admin.address;
    const parts = [a.address, a.city, a.state, a.postalCode].filter(Boolean);
    return parts.join(", ");
  };

  const handleSave = (values: { firstName: string; lastName: string; email: string; phone: string; address: string }) => {
    dispatch(updateAdmin({ ...values, image: admin?.image })).then((action: unknown) => {
      const a = action as { meta: { requestStatus: string }; error?: { message: string } };
      if (a.meta.requestStatus === "fulfilled") {
        setSnackbar({ open: true, severity: "success", message: "Profile updated successfully" });
      } else {
        setSnackbar({ open: true, severity: "error", message: a.error?.message || "Failed to save" });
      }
    });
  };

  if (loading && !admin) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", p: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3, width: "100%", maxWidth: 1120 }}>
      <Typography sx={{ fontSize: "20px", fontWeight: 700, color: "var(--text-primary)" }}>
        About section
      </Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, lg: 4 }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <AdminProfileCard
              name={`${admin?.firstName || ""} ${admin?.lastName || ""}`.trim() || "Admin"}
              email={admin?.email || ""}
              avatar={admin?.image || "/avatar.jpg"}
            />
            <AdminPasswordForm />
          </Box>
        </Grid>
        <Grid size={{ xs: 12, lg: 8 }}>
          <AdminProfileForm
            initialValues={
              admin
                ? {
                    firstName: admin.firstName,
                    lastName: admin.lastName,
                    email: admin.email,
                    phone: admin.phone,
                    address: formatAddress(),
                  }
                : undefined
            }
            onSave={handleSave}
            saving={saving}
          />
        </Grid>
      </Grid>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
          sx={{
            borderRadius: "8px",
            boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
            "& .MuiAlert-standardSuccess": { bgcolor: "#EAF8E7", color: "var(--text-primary)" },
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
