"use client";

import { createContext, useContext, useState, useEffect, ReactNode, useMemo } from "react";
import { createTheme, ThemeProvider, CssBaseline } from "@mui/material";

type ThemeMode = "light" | "dark";

interface ThemeContextType {
  mode: ThemeMode;
  toggle: () => void;
}

const ThemeCtx = createContext<ThemeContextType>({ mode: "light", toggle: () => {} });

export const useThemeMode = () => useContext(ThemeCtx);

const LIGHT = {
  "--bg-page": "#DEE0DD",
  "--bg-paper": "#FFFFFF",
  "--bg-elevated": "#F9FAFB",
  "--bg-subtle": "#F3F4F6",
  "--bg-sidebar": "#FFFFFF",
  "--bg-navbar": "#FFFFFF",
  "--bg-input": "#F9FAFB",
  "--bg-hover": "#F3F4F6",
  "--text-primary": "#23272E",
  "--text-secondary": "#6A717F",
  "--text-muted": "#9CA3AF",
  "--text-on-primary": "#FFFFFF",
  "--border": "#E5E7EB",
  "--shadow-sm": "0px 1px 3px 0px rgba(0,0,0,0.08)",
  "--shadow-md": "0px 1px 3px 0px rgba(0,0,0,0.2)",
  "--shadow-lg": "0px 4px 16px rgba(0,0,0,0.12)",
  "--table-stripe": "#FAFBFC",
  "--chip-stock-bg": "#EAF8E7",
  "--chip-stock-text": "#4EA674",
  "--chip-oos-bg": "#FEF2F2",
  "--chip-oos-text": "#EF4343",
};

const DARK = {
  "--bg-page": "#12141A",
  "--bg-paper": "#1E2128",
  "--bg-elevated": "#2A2D37",
  "--bg-subtle": "#2D3039",
  "--bg-sidebar": "#1A1D24",
  "--bg-navbar": "#1A1D24",
  "--bg-input": "#2A2D37",
  "--bg-hover": "#374151",
  "--text-primary": "#E5E7EB",
  "--text-secondary": "#9CA3AF",
  "--text-muted": "#6B7280",
  "--text-on-primary": "#FFFFFF",
  "--border": "#374151",
  "--shadow-sm": "0px 1px 3px 0px rgba(0,0,0,0.4)",
  "--shadow-md": "0px 1px 3px 0px rgba(0,0,0,0.5)",
  "--shadow-lg": "0px 4px 16px rgba(0,0,0,0.5)",
  "--table-stripe": "#232730",
  "--chip-stock-bg": "rgba(78,166,116,0.15)",
  "--chip-stock-text": "#4EA674",
  "--chip-oos-bg": "rgba(239,67,67,0.15)",
  "--chip-oos-text": "#EF4343",
};

function cssVars(v: Record<string, string>) {
  return Object.entries(v).map(([k, v]) => `${k}:${v}`).join(";");
}

export function ThemeModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme") as ThemeMode | null;
    if (saved === "dark" || saved === "light") setMode(saved);
    setMounted(true);
  }, []);

  const toggle = () => {
    setMode((prev) => {
      const next = prev === "light" ? "dark" : "light";
      localStorage.setItem("theme", next);
      return next;
    });
  };

  const vars = mode === "dark" ? DARK : LIGHT;

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: { main: "#4EA674" },
          ...(mode === "dark"
            ? {
                background: { default: "#12141A", paper: "#1E2128" },
                text: { primary: "#E5E7EB", secondary: "#9CA3AF" },
                divider: "#374151",
              }
            : {
                background: { default: "#DEE0DD", paper: "#FFFFFF" },
                text: { primary: "#23272E", secondary: "#6A717F" },
                divider: "#E5E7EB",
              }),
          error: { main: "#EF4343" },
          warning: { main: "#F59F0A" },
          success: { main: "#4EA674" },
        },
        typography: {
          fontFamily: "var(--font-lato), var(--font-geist-sans), sans-serif",
        },
        shape: { borderRadius: 8 },
        components: {
          MuiCssBaseline: {
            styleOverrides: {
              body: {
                backgroundColor: "var(--bg-page)",
                transition: "background-color 0.2s, color 0.2s",
              },
            },
          },
          MuiPaper: {
            styleOverrides: {
              root: {
                backgroundColor: "var(--bg-paper)",
                color: "var(--text-primary)",
                borderColor: "var(--border)",
              },
            },
          },
          MuiCard: {
            styleOverrides: {
              root: {
                backgroundColor: "var(--bg-paper)",
                color: "var(--text-primary)",
                boxShadow: "var(--shadow-sm)",
                borderRadius: "12px",
              },
            },
          },
          MuiTable: {
            styleOverrides: { root: { backgroundColor: "var(--bg-paper)" } },
          },
          MuiTableHead: {
            styleOverrides: {
              root: {
                "& .MuiTableCell-head": {
                  backgroundColor: "var(--bg-subtle)",
                  color: "var(--text-secondary)",
                  fontWeight: 600,
                  fontSize: "13px",
                  borderBottom: "1px solid var(--border)",
                },
              },
            },
          },
          MuiTableCell: {
            styleOverrides: {
              root: {
                backgroundColor: "var(--bg-paper)",
                color: "var(--text-primary)",
                borderBottom: "1px solid var(--border)",
                fontSize: "14px",
              },
            },
          },
          MuiTableRow: {
            styleOverrides: {
              root: {
                "&:hover": { backgroundColor: "var(--bg-hover)" },
                "&:nth-of-type(even)": { backgroundColor: "var(--table-stripe)" },
              },
            },
          },
          MuiChip: {
            styleOverrides: {
              root: { fontSize: "12px", fontWeight: 600 },
              filled: { backgroundColor: "var(--bg-elevated)", color: "var(--text-primary)" },
            },
          },
          MuiButton: {
            styleOverrides: {
              root: { textTransform: "none", fontWeight: 600, borderRadius: "8px", fontSize: "14px" },
              contained: { color: "white", "&:hover": { boxShadow: "var(--shadow-md)" } },
              outlined: {
                borderColor: "var(--border)",
                color: "var(--text-primary)",
                "&:hover": { backgroundColor: "var(--bg-hover)", borderColor: "var(--border)" },
              },
              text: {
                color: "var(--text-secondary)",
                "&:hover": { backgroundColor: "var(--bg-hover)" },
              },
            },
          },
          MuiInputBase: {
            styleOverrides: {
              root: {
                backgroundColor: "var(--bg-input)",
                color: "var(--text-primary)",
                borderRadius: "8px",
                "&.Mui-focused": { backgroundColor: "var(--bg-input)" },
                "&.Mui-disabled": { backgroundColor: "var(--bg-subtle)" },
              },
              input: {
                color: "var(--text-primary)",
                "&::placeholder": { color: "var(--text-muted)", opacity: 1 },
              },
            },
          },
          MuiOutlinedInput: {
            styleOverrides: {
              notchedOutline: { borderColor: "var(--border)" },
              root: {
                "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "var(--border)" },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#4EA674" },
              },
            },
          },
          MuiInputLabel: {
            styleOverrides: {
              root: {
                color: "var(--text-secondary)",
                "&.Mui-focused": { color: "#4EA674" },
              },
            },
          },
          MuiSelect: { styleOverrides: { icon: { color: "var(--text-secondary)" } } },
          MuiMenu: { styleOverrides: { paper: { backgroundColor: "var(--bg-paper)", boxShadow: "var(--shadow-lg)" } } },
          MuiMenuItem: {
            styleOverrides: {
              root: {
                color: "var(--text-primary)",
                "&:hover": { backgroundColor: "var(--bg-hover)" },
                "&.Mui-selected": {
                  backgroundColor: "rgba(78,166,116,0.12)",
                  "&:hover": { backgroundColor: "rgba(78,166,116,0.2)" },
                },
              },
            },
          },
          MuiDivider: { styleOverrides: { root: { borderColor: "var(--border)" } } },
          MuiDialog: {
            styleOverrides: {
              paper: { backgroundColor: "var(--bg-paper)", color: "var(--text-primary)", boxShadow: "var(--shadow-lg)" },
            },
          },
          MuiDialogTitle: { styleOverrides: { root: { color: "var(--text-primary)" } } },
          MuiDialogContentText: { styleOverrides: { root: { color: "var(--text-secondary)" } } },
          MuiAppBar: {
            styleOverrides: {
              root: { backgroundColor: "var(--bg-navbar)", color: "var(--text-primary)", boxShadow: "none" },
            },
          },
          MuiDrawer: {
            styleOverrides: {
              paper: { backgroundColor: "var(--bg-sidebar)", color: "var(--text-primary)", borderRight: "1px solid var(--border)" },
            },
          },
          MuiList: { styleOverrides: { root: { backgroundColor: "transparent", color: "var(--text-primary)" } } },
          MuiListItemText: {
            styleOverrides: {
              primary: { color: "var(--text-primary)" },
              secondary: { color: "var(--text-secondary)" },
            },
          },
          MuiAvatar: { styleOverrides: { root: { backgroundColor: "var(--bg-elevated)" } } },
          MuiRating: {
            styleOverrides: {
              iconFilled: { color: "#F59F0A" },
              iconEmpty: { color: "var(--border)" },
            },
          },
          MuiBadge: { styleOverrides: { badge: { color: "white" } } },
          MuiTooltip: {
            styleOverrides: {
              tooltip: {
                backgroundColor: "var(--bg-paper)",
                color: "var(--text-primary)",
                boxShadow: "var(--shadow-md)",
                border: "1px solid var(--border)",
              },
            },
          },
          MuiTab: {
            styleOverrides: {
              root: {
                color: "var(--text-secondary)",
                "&.Mui-selected": { color: "#4EA674" },
              },
            },
          },
          MuiToggleButton: {
            styleOverrides: {
              root: {
                backgroundColor: "var(--bg-paper)",
                color: "var(--text-primary)",
                borderColor: "var(--border)",
                "&.Mui-selected": {
                  backgroundColor: "rgba(78,166,116,0.12)",
                  color: "#4EA674",
                },
              },
            },
          },
          MuiAlert: {
            styleOverrides: {
              root: {
                backgroundColor: "var(--bg-paper)",
                color: "var(--text-primary)",
                "&.MuiAlert-standardSuccess": { backgroundColor: "rgba(78,166,116,0.1)" },
                "&.MuiAlert-standardError": { backgroundColor: "rgba(239,67,67,0.1)" },
                "&.MuiAlert-standardWarning": { backgroundColor: "rgba(245,159,10,0.1)" },
                "&.MuiAlert-standardInfo": { backgroundColor: "rgba(59,130,246,0.1)" },
              },
            },
          },
          MuiSnackbarContent: {
            styleOverrides: { root: { backgroundColor: "var(--bg-paper)", color: "var(--text-primary)", boxShadow: "var(--shadow-lg)" } },
          },
          MuiPagination: {
            styleOverrides: {
              root: {
                "& .MuiPaginationItem-root": {
                  color: "var(--text-secondary)",
                  "&.Mui-selected": { backgroundColor: "#4EA674", color: "white", "&:hover": { backgroundColor: "#3d8f5d" } },
                },
              },
            },
          },
        },
      }),
    [mode]
  );

  if (!mounted) {
    return (
      <ThemeProvider theme={createTheme({ palette: { mode: "light" } })}>
        {children}
      </ThemeProvider>
    );
  }

  return (
    <ThemeCtx.Provider value={{ mode, toggle }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <style>{`:root{${cssVars(vars)}}`}</style>
        {children}
      </ThemeProvider>
    </ThemeCtx.Provider>
  );
}
