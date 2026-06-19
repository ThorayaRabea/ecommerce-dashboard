"use client";

import { useState } from "react";
import { Box, Typography, Button, Dialog, DialogTitle, DialogContent, TextField, DialogActions, IconButton } from "@mui/material";

const defaultAccounts = [
  { name: "Google", color: "#DB4437", icon: "G", url: "https://google.com" },
  { name: "Facebook", color: "#1877F2", icon: "f", url: "https://facebook.com" },
  { name: "Twitter", color: "#1DA1F2", icon: "X", url: "https://twitter.com" },
];

interface SocialLink {
  platform: string;
  url: string;
}

export default function AdminSocialLinks() {
  const [links, setLinks] = useState<SocialLink[]>(
    defaultAccounts.map((a) => ({ platform: a.name, url: a.url }))
  );
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [platform, setPlatform] = useState("");
  const [url, setUrl] = useState("");

  const openAdd = () => {
    setEditingIndex(null);
    setPlatform("");
    setUrl("");
    setDialogOpen(true);
  };

  const openEdit = (index: number) => {
    setEditingIndex(index);
    setPlatform(links[index].platform);
    setUrl(links[index].url);
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (!platform.trim() || !url.trim()) return;
    if (editingIndex !== null) {
      setLinks((prev) =>
        prev.map((l, i) => (i === editingIndex ? { platform: platform.trim(), url: url.trim() } : l))
      );
    } else {
      setLinks((prev) => [...prev, { platform: platform.trim(), url: url.trim() }]);
    }
    setPlatform("");
    setUrl("");
    setDialogOpen(false);
  };

  const displayedAccounts = links.map((l) => {
    const def = defaultAccounts.find((d) => d.name === l.platform);
    if (def) return { ...def, url: l.url };
    return {
      name: l.platform,
      color: "var(--text-secondary)",
      icon: l.platform.charAt(0).toUpperCase(),
      url: l.url,
    };
  });

  return (
    <Box sx={{ width: "100%" }}>
      <Typography sx={{ fontSize: "12px", fontWeight: 500, color: "var(--text-secondary)", mb: 2 }}>
        Linked with Social media
      </Typography>
      <Box sx={{ display: "flex", justifyContent: "center", gap: 3, mb: 2, flexWrap: "wrap" }}>
        {displayedAccounts.map((a, idx) => (
          <Box
            key={a.name}
            sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
          >
            <Box
              component="a"
              href={a.url}
              target="_blank"
              rel="noopener noreferrer"
              sx={{ display: "flex", alignItems: "center", gap: 0.5, textDecoration: "none" }}
            >
              <Box
                sx={{
                  width: 20,
                  height: 20,
                  borderRadius: "4px",
                  bgcolor: a.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontSize: "11px",
                  fontWeight: 700,
                }}
              >
                {a.icon}
              </Box>
              <Typography sx={{ fontSize: "10px", color: "#4EA674", textDecoration: "underline", cursor: "pointer" }}>
                {idx < defaultAccounts.length ? "Linked" : "Added"}
              </Typography>
            </Box>
            <IconButton
              size="small"
              onClick={() => openEdit(idx)}
              sx={{ color: "var(--text-muted)", p: 0.25 }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
              </svg>
            </IconButton>
          </Box>
        ))}
      </Box>

      <Button
        fullWidth
        onClick={openAdd}
        startIcon={
          <Box component="span" sx={{ display: "flex", alignItems: "center", color: "var(--text-secondary)", fontSize: "16px", lineHeight: 1 }}>
            +
          </Box>
        }
        sx={{
          py: 1,
          border: "1px solid #E5E7EB",
          borderRadius: "50px",
          color: "var(--text-secondary)",
          fontSize: "13px",
          textTransform: "none",
          "&:hover": { bgcolor: "var(--bg-hover)" },
        }}
      >
        Add Social Media
      </Button>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontSize: "16px", fontWeight: 700, color: "var(--text-primary)" }}>
          {editingIndex !== null ? "Edit Social Media" : "Add Social Media"}
        </DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: "16px !important" }}>
          <TextField
            size="small"
            label="Platform name"
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            fullWidth
            disabled={editingIndex !== null && editingIndex < defaultAccounts.length}
            sx={{
              "& .MuiOutlinedInput-notchedOutline": { borderColor: "var(--border)" },
              "& .MuiInputBase-root": { bgcolor: "var(--bg-hover)", borderRadius: "8px", fontSize: "13px" },
              "& .MuiInputLabel-root": { fontSize: "13px", color: "var(--text-secondary)" },
            }}
          />
          <TextField
            size="small"
            label="URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            fullWidth
            sx={{
              "& .MuiOutlinedInput-notchedOutline": { borderColor: "var(--border)" },
              "& .MuiInputBase-root": { bgcolor: "var(--bg-hover)", borderRadius: "8px", fontSize: "13px" },
              "& .MuiInputLabel-root": { fontSize: "13px", color: "var(--text-secondary)" },
            }}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button
            onClick={() => setDialogOpen(false)}
            sx={{ color: "var(--text-secondary)", textTransform: "none", fontSize: "13px" }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSave}
            disabled={!platform.trim() || !url.trim()}
            sx={{
              bgcolor: "#4EA674",
              borderRadius: "8px",
              textTransform: "none",
              fontSize: "13px",
              "&:hover": { bgcolor: "#3d8f63" },
              "&.Mui-disabled": { bgcolor: "#A3D4B4" },
            }}
          >
            {editingIndex !== null ? "Save" : "Add"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
