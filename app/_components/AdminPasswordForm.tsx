"use client";

import { useState } from "react";
import {
  Box, Typography, TextField, Button, InputAdornment, IconButton,
  Snackbar, Alert, CircularProgress,
} from "@mui/material";

export default function AdminPasswordForm() {
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showRe, setShowRe] = useState(false);
  const [current, setCurrent] = useState("");
  const [newPass, setNewPass] = useState("");
  const [rePass, setRePass] = useState("");
  const [currentErr, setCurrentErr] = useState("");
  const [newErr, setNewErr] = useState("");
  const [reErr, setReErr] = useState("");
  const [saving, setSaving] = useState(false);
  const [snackbar, setSnackbar] = useState<{ open: boolean; severity: "success" | "error"; message: string }>({
    open: false,
    severity: "success",
    message: "",
  });

  const validate = () => {
    let valid = true;
    setCurrentErr("");
    setNewErr("");
    setReErr("");
    if (!current.trim()) {
      setCurrentErr("Current password is required");
      valid = false;
    }
    if (newPass.length < 8) {
      setNewErr("New password must be at least 8 characters");
      valid = false;
    }
    if (rePass !== newPass) {
      setReErr("Passwords do not match");
      valid = false;
    }
    return valid;
  };

  const handleSave = async () => {
    if (!validate()) return;
    setSaving(true);
    try {
      const res = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: "emilys", password: current }),
      });
      if (!res.ok) {
        setCurrentErr("Current password is incorrect");
        setSaving(false);
        return;
      }
      setCurrent("");
      setNewPass("");
      setRePass("");
      setSnackbar({ open: true, severity: "success", message: "Password changed successfully" });
    } catch {
      setSnackbar({ open: true, severity: "error", message: "Failed to change password" });
    } finally {
      setSaving(false);
    }
  };

  const fieldSx = {
    "& .MuiOutlinedInput-notchedOutline": { borderColor: "var(--border)" },
    "& .MuiInputBase-root": { bgcolor: "var(--bg-hover)", borderRadius: "8px", fontSize: "13px" },
    "& .MuiInputLabel-root": { fontSize: "13px", color: "var(--text-secondary)" },
  };

  return (
    <Box
      sx={{
        bgcolor: "var(--bg-paper)",
        borderRadius: "12px",
        p: 3,
        border: "1px solid #F3F4F6",
        boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.08)",
      }}
    >
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography sx={{ fontSize: "15px", fontWeight: 700, color: "var(--text-primary)" }}>
          Change Password
        </Typography>
        <Box
          component="a"
          href="#"
          sx={{
            fontSize: "11px",
            color: "#4EA674",
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: 0.25,
            "&:hover": { textDecoration: "underline" },
          }}
        >
          Need help
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>
          </svg>
        </Box>
      </Box>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
        <TextField
          size="small"
          label="Current Password"
          type={showCurrent ? "text" : "password"}
          value={current}
          onChange={(e) => { setCurrent(e.target.value); setCurrentErr(""); }}
          error={!!currentErr}
          helperText={currentErr}
          placeholder="Enter password"
          fullWidth
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => setShowCurrent(!showCurrent)} edge="end" sx={{ color: "var(--text-muted)" }}>
                    {showCurrent ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                        <line x1="1" x2="23" y1="1" y2="23"/>
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
          sx={{
            "& .MuiOutlinedInput-notchedOutline": { borderColor: currentErr ? "#d32f2f" : "var(--border)" },
            "& .MuiInputBase-root": { bgcolor: "var(--bg-hover)", borderRadius: "8px", fontSize: "13px" },
            "& .MuiInputLabel-root": { fontSize: "13px", color: "var(--text-secondary)" },
            "& .MuiFormHelperText-root": { color: "#d32f2f", fontSize: "11px", mx: 0 },
          }}
        />
        <Box
          component="a"
          href="#"
          sx={{ fontSize: "10px", color: "#4EA674", textDecoration: "none", mt: -0.5, "&:hover": { textDecoration: "underline" } }}
        >
          Forgot Current Password? Click here
        </Box>

        <TextField
          size="small"
          label="New Password"
          type={showNew ? "text" : "password"}
          value={newPass}
          onChange={(e) => { setNewPass(e.target.value); setNewErr(""); }}
          error={!!newErr}
          helperText={newErr}
          placeholder="Enter password"
          fullWidth
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => setShowNew(!showNew)} edge="end" sx={{ color: "var(--text-muted)" }}>
                    {showNew ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                        <line x1="1" x2="23" y1="1" y2="23"/>
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
          sx={{
            "& .MuiOutlinedInput-notchedOutline": { borderColor: newErr ? "#d32f2f" : "var(--border)" },
            "& .MuiInputBase-root": { bgcolor: "var(--bg-hover)", borderRadius: "8px", fontSize: "13px" },
            "& .MuiInputLabel-root": { fontSize: "13px", color: "var(--text-secondary)" },
            "& .MuiFormHelperText-root": { color: "#d32f2f", fontSize: "11px", mx: 0 },
          }}
        />

        <TextField
          size="small"
          label="Re-enter Password"
          type={showRe ? "text" : "password"}
          value={rePass}
          onChange={(e) => { setRePass(e.target.value); setReErr(""); }}
          error={!!reErr}
          helperText={reErr}
          placeholder="Enter password"
          fullWidth
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => setShowRe(!showRe)} edge="end" sx={{ color: "var(--text-muted)" }}>
                    {showRe ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                        <line x1="1" x2="23" y1="1" y2="23"/>
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
          sx={{
            "& .MuiOutlinedInput-notchedOutline": { borderColor: reErr ? "#d32f2f" : "var(--border)" },
            "& .MuiInputBase-root": { bgcolor: "var(--bg-hover)", borderRadius: "8px", fontSize: "13px" },
            "& .MuiInputLabel-root": { fontSize: "13px", color: "var(--text-secondary)" },
            "& .MuiFormHelperText-root": { color: "#d32f2f", fontSize: "11px", mx: 0 },
          }}
        />

        <Button
          fullWidth
          variant="contained"
          disabled={saving}
          onClick={handleSave}
          sx={{
            bgcolor: "#4EA674",
            borderRadius: "8px",
            py: 1.5,
            fontSize: "14px",
            fontWeight: 500,
            textTransform: "none",
            mt: 1,
            "&:hover": { bgcolor: "#3d8f63" },
            "&.Mui-disabled": { bgcolor: "#A3D4B4" },
          }}
        >
          {saving ? <CircularProgress size={20} sx={{ color: "white" }} /> : "Save Change"}
        </Button>
      </Box>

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
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
