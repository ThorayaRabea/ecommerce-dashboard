import {
  Box,
  Typography,
  Button,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  CircularProgress,
} from "@mui/material";
import { useSelector } from "react-redux";
import type { RootState } from "../lib/store";
import { FilterIcon } from "./icons";
import { useRouter } from "next/navigation";

export default function BestSellingTable() {
  const router = useRouter();
  const { items, loading, error } = useSelector(
    (state: RootState) => state.products
  );

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 4, textAlign: "center", color: "error.main" }}>
        {error}
      </Box>
    );
  }

  return (
    <Box
      sx={{
        bgcolor: "var(--bg-paper)",
        p: 2.5,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        borderRadius: "8px",
        boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.2)",
      }}
    >
      {/* Top Row */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography
          sx={{ fontSize: "18px", fontWeight: 700, color: "var(--text-primary)" }}
        >
          Best selling product
        </Typography>
        <Button
          variant="contained"
          startIcon={<FilterIcon />}
          sx={{
            bgcolor: "#4EA674",
            borderRadius: "8px",
            fontSize: "12px",
            "&:hover": { bgcolor: "#3d8f63" },
          }}
        >
          Filter
        </Button>
      </Box>

      {/* Table */}
      <Table>
        <TableHead>
          <TableRow sx={{ bgcolor: "#EAF8E7" }}>
            {["PRODUCT", "TOTAL ORDER", "STATUS", "PRICE"].map((col) => (
              <TableCell
                key={col}
                sx={{
                  fontSize: "12px",
                  color: "var(--text-secondary)",
                  fontWeight: 500,
                  borderBottom: "none",
                  whiteSpace: "nowrap",
                }}
              >
                {col}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {[...items].sort((a, b) => b.rating - a.rating).slice(0, 4).map((p) => (
            <TableRow
              key={p.id}
              onClick={() => router.push(`/product/${p.id}`)}
              sx={{ cursor: "pointer", "&:hover": { bgcolor: "var(--bg-hover)" } }}
            >
              <TableCell sx={{ borderBottom: "none", py: 1.5 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  <Box
                    sx={{
                      width: 46,
                      height: 46,
                      borderRadius: "8px",
                      bgcolor: "var(--bg-subtle)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src={p.thumbnail}
                      alt={p.title}
                      style={{ width: 40, height: 40, objectFit: "contain" }}
                    />
                  </Box>
                  <Typography sx={{ fontSize: "14px", color: "var(--text-primary)" }}>
                    {p.title}
                  </Typography>
                </Box>
              </TableCell>
              <TableCell
                sx={{
                  fontSize: "14px",
                  color: "var(--text-primary)",
                  borderBottom: "none",
                  py: 1.5,
                }}
              >
                {p.stock}
              </TableCell>
              <TableCell sx={{ borderBottom: "none", py: 1.5 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      bgcolor:
                        p.stock > 50 ? "#21C45D" : "#EF4343",
                    }}
                  />
                  <Typography
                    sx={{
                      fontSize: "14px",
                      color:
                        p.stock > 50 ? "#21C45D" : "#EF4343",
                    }}
                  >
                    {p.stock > 50 ? "Stock" : "Stock out"}
                  </Typography>
                </Box>
              </TableCell>
              <TableCell
                sx={{
                  fontSize: "14px",
                  color: "var(--text-primary)",
                  borderBottom: "none",
                  py: 1.5,
                }}
              >
                ${p.price}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Details Button */}
      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Button
          variant="outlined"
          sx={{
            fontSize: "12px",
            borderRadius: "50px",
            borderColor: "#6467F2",
            color: "#6467F2",
          }}
        >
          Details
        </Button>
      </Box>
    </Box>
  );
}
