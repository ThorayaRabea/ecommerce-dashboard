"use client";

import { useRef } from "react";
import { Box, Typography, IconButton, Avatar, Button, Dialog, DialogTitle, DialogContent, TextField, DialogActions } from "@mui/material";
import { useDispatch } from "react-redux";
import { setAdminImage } from "../lib/adminSlice";
import AdminSocialLinks from "./AdminSocialLinks";

interface AdminProfileCardProps {
  name?: string;
  email?: string;
  avatar?: string;
}

export default function AdminProfileCard({ name = "Admin", email = "", avatar = "/avatar.jpg" }: AdminProfileCardProps) {
  const dispatch = useDispatch();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        dispatch(setAdminImage(reader.result));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDeletePhoto = () => {
    dispatch(setAdminImage("/avatar.jpg"));
  };

  return (
    <Box
      sx={{
        bgcolor: "var(--bg-paper)",
        borderRadius: "12px",
        p: 3,
        border: "1px solid #F3F4F6",
        boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.08)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: "none" }}
      />

      <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 0.5, width: "100%", mb: 2 }}>
        <IconButton size="small" sx={{ color: "var(--text-muted)" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
          </svg>
        </IconButton>
        <IconButton size="small" sx={{ color: "var(--text-muted)" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
            <line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/>
            <line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>
          </svg>
        </IconButton>
      </Box>

      <Avatar
        src={avatar}
        alt={name}
        sx={{ width: 88, height: 88, mb: 2, border: "2px solid white", boxShadow: "0px 2px 6px rgba(0,0,0,0.1)" }}
      />

      <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
        <Button
          variant="contained"
          onClick={() => fileInputRef.current?.click()}
          sx={{
            bgcolor: "#4EA674",
            borderRadius: "8px",
            px: 2,
            py: 0.5,
            fontSize: "12px",
            fontWeight: 500,
            textTransform: "none",
            "&:hover": { bgcolor: "#3d8f63" },
          }}
        >
          Upload New
        </Button>
        <Button
          variant="outlined"
          onClick={handleDeletePhoto}
          sx={{
            borderRadius: "8px",
            px: 2,
            py: 0.5,
            fontSize: "12px",
            fontWeight: 500,
            textTransform: "none",
            color: "var(--text-secondary)",
            borderColor: "var(--border)",
            "&:hover": { bgcolor: "var(--bg-hover)", borderColor: "var(--border)" },
          }}
        >
          Delete
        </Button>
      </Box>

      <Typography sx={{ fontSize: "18px", fontWeight: 700, color: "var(--text-primary)", mb: 0.5 }}>
        {name}
      </Typography>

      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 3 }}>
        <Typography sx={{ fontSize: "13px", color: "var(--text-muted)" }}>
          {email}
        </Typography>
        <IconButton size="small" sx={{ color: "var(--text-muted)", p: 0.25 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="14" height="14" x="8" y="8" rx="2" ry="2"/>
            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
          </svg>
        </IconButton>
      </Box>

      <AdminSocialLinks />
    </Box>
  );
}
