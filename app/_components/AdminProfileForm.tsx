"use client";

import { useState, useEffect, useRef } from "react";
import {
  Box, Typography, TextField, Button, Grid, CircularProgress,
  InputAdornment, IconButton, Tooltip, Select, MenuItem,
} from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../lib/store";
import { setAdminImage } from "../lib/adminSlice";

const countries = [
  { code: "US", dial: "+1", flag: "🇺🇸", name: "United States" },
  { code: "GB", dial: "+44", flag: "🇬🇧", name: "United Kingdom" },
  { code: "EG", dial: "+20", flag: "🇪🇬", name: "Egypt" },
  { code: "SA", dial: "+966", flag: "🇸🇦", name: "Saudi Arabia" },
  { code: "AE", dial: "+971", flag: "🇦🇪", name: "UAE" },
  { code: "QA", dial: "+974", flag: "🇶🇦", name: "Qatar" },
  { code: "KW", dial: "+965", flag: "🇰🇼", name: "Kuwait" },
  { code: "BH", dial: "+973", flag: "🇧🇭", name: "Bahrain" },
  { code: "OM", dial: "+968", flag: "🇴🇲", name: "Oman" },
  { code: "JO", dial: "+962", flag: "🇯🇴", name: "Jordan" },
  { code: "CA", dial: "+1", flag: "🇨🇦", name: "Canada" },
  { code: "AU", dial: "+61", flag: "🇦🇺", name: "Australia" },
  { code: "DE", dial: "+49", flag: "🇩🇪", name: "Germany" },
  { code: "FR", dial: "+33", flag: "🇫🇷", name: "France" },
  { code: "IT", dial: "+39", flag: "🇮🇹", name: "Italy" },
  { code: "ES", dial: "+34", flag: "🇪🇸", name: "Spain" },
  { code: "NL", dial: "+31", flag: "🇳🇱", name: "Netherlands" },
  { code: "BE", dial: "+32", flag: "🇧🇪", name: "Belgium" },
  { code: "CH", dial: "+41", flag: "🇨🇭", name: "Switzerland" },
  { code: "SE", dial: "+46", flag: "🇸🇪", name: "Sweden" },
  { code: "NO", dial: "+47", flag: "🇳🇴", name: "Norway" },
  { code: "DK", dial: "+45", flag: "🇩🇰", name: "Denmark" },
  { code: "FI", dial: "+358", flag: "🇫🇮", name: "Finland" },
  { code: "JP", dial: "+81", flag: "🇯🇵", name: "Japan" },
  { code: "KR", dial: "+82", flag: "🇰🇷", name: "South Korea" },
  { code: "CN", dial: "+86", flag: "🇨🇳", name: "China" },
  { code: "IN", dial: "+91", flag: "🇮🇳", name: "India" },
  { code: "BR", dial: "+55", flag: "🇧🇷", name: "Brazil" },
  { code: "MX", dial: "+52", flag: "🇲🇽", name: "Mexico" },
  { code: "TR", dial: "+90", flag: "🇹🇷", name: "Turkey" },
  { code: "RU", dial: "+7", flag: "🇷🇺", name: "Russia" },
  { code: "ZA", dial: "+27", flag: "🇿🇦", name: "South Africa" },
  { code: "NG", dial: "+234", flag: "🇳🇬", name: "Nigeria" },
  { code: "MY", dial: "+60", flag: "🇲🇾", name: "Malaysia" },
  { code: "SG", dial: "+65", flag: "🇸🇬", name: "Singapore" },
  { code: "PH", dial: "+63", flag: "🇵🇭", name: "Philippines" },
  { code: "PK", dial: "+92", flag: "🇵🇰", name: "Pakistan" },
  { code: "BD", dial: "+880", flag: "🇧🇩", name: "Bangladesh" },
  { code: "ID", dial: "+62", flag: "🇮🇩", name: "Indonesia" },
];

interface AdminProfileFormProps {
  initialValues?: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
  };
  onSave?: (values: { firstName: string; lastName: string; email: string; phone: string; address: string }) => void;
  saving?: boolean;
}

export default function AdminProfileForm({ initialValues, onSave, saving }: AdminProfileFormProps) {
  const dispatch = useDispatch();
  const { data: admin } = useSelector((s: RootState) => s.admin);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showPass, setShowPass] = useState(false);
  const [firstName, setFirstName] = useState("Wade");
  const [lastName, setLastName] = useState("Warren");
  const [password, setPassword] = useState("**********");
  const [countryCode, setCountryCode] = useState("US");
  const [phone, setPhone] = useState("(406) 555-0120");
  const [email, setEmail] = useState("wade.warren@example.com");
  const [dob, setDob] = useState("12- January- 1999");
  const [location, setLocation] = useState("2972 Westheimer Rd. Santa Ana, Illinois 85486");
  const [biography, setBiography] = useState("");

  useEffect(() => {
    if (initialValues) {
      setFirstName(initialValues.firstName);
      setLastName(initialValues.lastName);
      setEmail(initialValues.email);
      setPhone(initialValues.phone);
      setLocation(initialValues.address);
    }
  }, [initialValues]);

  const fieldSx = {
    "& .MuiOutlinedInput-notchedOutline": { borderColor: "var(--border)" },
    "& .MuiInputBase-root": { bgcolor: "var(--bg-hover)", borderRadius: "8px", fontSize: "13px" },
    "& .MuiInputLabel-root": { fontSize: "13px", color: "var(--text-secondary)" },
    "& .MuiInputBase-input": { color: "var(--text-primary)" },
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
        <Typography sx={{ fontSize: "16px", fontWeight: 700, color: "var(--text-primary)" }}>
          Profile Update
        </Typography>
        <Button
          startIcon={
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
            </svg>
          }
          sx={{
            px: 2,
            py: 0.75,
            border: "1px solid #E5E7EB",
            borderRadius: "6px",
            color: "var(--text-secondary)",
            fontSize: "13px",
            textTransform: "none",
            "&:hover": { bgcolor: "var(--bg-hover)" },
          }}
        >
          Edit
        </Button>
      </Box>

      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            if (typeof reader.result === "string") {
              dispatch(setAdminImage(reader.result));
            }
          };
          reader.readAsDataURL(file);
        }}
        style={{ display: "none" }}
      />
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 4 }}>
        <Box
          sx={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            bgcolor: "var(--bg-subtle)",
            overflow: "hidden",
            flexShrink: 0,
            border: "2px solid white",
            boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          <img
            src={admin?.image || "/avatar.jpg"}
            alt="Avatar"
            referrerPolicy="no-referrer"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            onError={(e) => {
              const img = e.target as HTMLImageElement;
              if (!img.dataset.proxied && img.src) {
                img.dataset.proxied = "1";
                img.src = `/api/proxy-image?url=${encodeURIComponent(img.src)}`;
              }
            }}
          />
        </Box>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Button
            variant="contained"
            onClick={() => fileInputRef.current?.click()}
            sx={{
              bgcolor: "#4EA674",
              borderRadius: "8px",
              px: 3,
              py: 1,
              fontSize: "13px",
              fontWeight: 500,
              textTransform: "none",
              "&:hover": { bgcolor: "#3d8f63" },
            }}
          >
            Upload New
          </Button>
          <Button
            variant="outlined"
            onClick={() => dispatch(setAdminImage("/avatar.jpg"))}
            sx={{
              borderRadius: "8px",
              px: 3,
              py: 1,
              fontSize: "13px",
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
      </Box>

      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            size="small"
            label="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            fullWidth
            sx={fieldSx}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            size="small"
            label="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            fullWidth
            sx={fieldSx}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Tooltip title="Coming soon" arrow placement="top">
            <TextField
              size="small"
              label="Password"
              type={showPass ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              fullWidth
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton size="small" onClick={() => setShowPass(!showPass)} edge="end" sx={{ color: "var(--text-muted)" }}>
                        {showPass ? (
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
              sx={fieldSx}
            />
          </Tooltip>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            size="small"
            label="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            fullWidth
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Select
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      size="small"
                      variant="standard"
                      disableUnderline
                      sx={{
                        fontSize: "13px",
                        color: "var(--text-primary)",
                        "& .MuiSelect-select": {
                          display: "flex",
                          alignItems: "center",
                          gap: 0.5,
                          py: 0,
                          pr: 1.5,
                        },
                      }}
                    >
                      {countries.map((c) => (
                        <MenuItem key={c.code} value={c.code} sx={{ fontSize: "13px", gap: 1 }}>
                          <span>{c.flag}</span>
                          <span>{c.dial}</span>
                        </MenuItem>
                      ))}
                    </Select>
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              "& .MuiOutlinedInput-notchedOutline": { borderColor: "var(--border)" },
              "& .MuiInputBase-root": { bgcolor: "var(--bg-hover)", borderRadius: "8px", fontSize: "13px", pl: 0.5 },
              "& .MuiInputLabel-root": { fontSize: "13px", color: "var(--text-secondary)" },
              "& .MuiInputBase-input": { color: "var(--text-primary)" },
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            size="small"
            label="E-mail"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
            sx={fieldSx}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Tooltip title="Coming soon" arrow placement="top">
            <TextField
              size="small"
              label="Date of Birth"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              fullWidth
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <Box sx={{ color: "var(--text-muted)", display: "flex", pointerEvents: "none" }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/>
                          <line x1="16" x2="16" y1="2" y2="6"/>
                          <line x1="8" x2="8" y1="2" y2="6"/>
                          <line x1="3" x2="21" y1="10" y2="10"/>
                        </svg>
                      </Box>
                    </InputAdornment>
                  ),
                },
              }}
              sx={fieldSx}
            />
          </Tooltip>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <TextField
            size="small"
            label="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            fullWidth
            sx={fieldSx}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Tooltip title="Coming soon" arrow placement="top">
            <Box>
              <Typography sx={{ fontSize: "12px", fontWeight: 500, color: "var(--text-secondary)", mb: 1 }}>
                Credit Card
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  p: 2,
                  borderRadius: "8px",
                  border: "1px solid #E5E7EB",
                  bgcolor: "var(--bg-hover)",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  <Box sx={{ display: "flex" }}>
                    <Box sx={{ width: 20, height: 20, borderRadius: "50%", bgcolor: "#EF4444", opacity: 0.8 }} />
                    <Box sx={{ width: 20, height: 20, borderRadius: "50%", bgcolor: "#EAB308", opacity: 0.8, ml: -1 }} />
                  </Box>
                  <Typography sx={{ fontSize: "13px", color: "var(--text-primary)", fontWeight: 500 }}>
                    843-4359-4444
                  </Typography>
                </Box>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: "var(--text-muted)" }}>
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </Box>
            </Box>
          </Tooltip>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Tooltip title="Coming soon" arrow placement="top">
            <TextField
              size="small"
              label="Biography"
              value={biography}
              onChange={(e) => setBiography(e.target.value)}
              placeholder="Enter a biography about you"
              fullWidth
              multiline
              rows={4}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end" sx={{ alignSelf: "flex-end", mb: 1, mr: 0.5 }}>
                      <Box sx={{ display: "flex", gap: 0.5 }}>
                        <IconButton size="small" sx={{ color: "var(--text-muted)" }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
                          </svg>
                        </IconButton>
                        <IconButton size="small" sx={{ color: "var(--text-muted)" }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M15 4V2m0 2v2m0-2h-2m2 0h2M8 17H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/>
                            <path d="M21 12v7a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-7m12-2-3-3m3 3-3 3"/>
                          </svg>
                        </IconButton>
                      </Box>
                    </InputAdornment>
                  ),
                },
              }}
              sx={{
                "& .MuiOutlinedInput-notchedOutline": { borderColor: "var(--border)" },
                "& .MuiInputBase-root": { bgcolor: "var(--bg-paper)", borderRadius: "8px", fontSize: "13px" },
                "& .MuiInputLabel-root": { fontSize: "13px", color: "var(--text-secondary)" },
                "& .MuiInputBase-input": { color: "var(--text-primary)" },
              }}
            />
          </Tooltip>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Box sx={{ display: "flex", justifyContent: "flex-end", pt: 1 }}>
            <Button
              variant="contained"
              disabled={saving}
              onClick={() =>
                onSave?.({ firstName, lastName, email, phone, address: location })
              }
              sx={{
                bgcolor: "#4EA674",
                borderRadius: "8px",
                px: 5,
                py: 1.25,
                fontSize: "14px",
                fontWeight: 500,
                textTransform: "none",
                "&:hover": { bgcolor: "#3d8f63" },
                "&.Mui-disabled": { bgcolor: "#A3D4B4" },
              }}
            >
              {saving ? <CircularProgress size={18} sx={{ color: "white" }} /> : "Save"}
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
