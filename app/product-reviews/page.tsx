"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Box, Typography, Paper, CircularProgress, Select,
  MenuItem, FormControl, InputBase, Rating, Avatar, Divider,
} from "@mui/material";
import { Search } from "@mui/icons-material";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../lib/store";
import { fetchProducts } from "../lib/productsSlice";
import type { Review } from "@/interfaces/home";
import Link from "next/link";

interface ReviewItem {
  review: Review;
  productId: number;
  productTitle: string;
  productThumbnail: string;
}

type SortKey = "date-desc" | "date-asc" | "rating-desc" | "rating-asc";

export default function ProductReviewsPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading } = useSelector((s: RootState) => s.products);
  const [ratingFilter, setRatingFilter] = useState(0);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortKey>("date-desc");

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const allReviews = useMemo(() => {
    const result: ReviewItem[] = [];
    items.forEach((p) => {
      if (p.reviews && p.reviews.length > 0) {
        p.reviews.forEach((r) => {
          result.push({
            review: r,
            productId: p.id,
            productTitle: p.title,
            productThumbnail: p.thumbnail,
          });
        });
      }
    });
    return result;
  }, [items]);

  const processedReviews = useMemo(() => {
    let list = [...allReviews];

    if (ratingFilter > 0) {
      list = list.filter((r) => Math.round(r.review.rating) === ratingFilter);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (r) =>
          r.review.reviewerName.toLowerCase().includes(q) ||
          r.productTitle.toLowerCase().includes(q)
      );
    }

    list.sort((a, b) => {
      switch (sort) {
        case "date-desc":
          return new Date(b.review.date).getTime() - new Date(a.review.date).getTime();
        case "date-asc":
          return new Date(a.review.date).getTime() - new Date(b.review.date).getTime();
        case "rating-desc":
          return b.review.rating - a.review.rating;
        case "rating-asc":
          return a.review.rating - b.review.rating;
        default:
          return 0;
      }
    });

    return list;
  }, [allReviews, ratingFilter, search, sort]);

  const ratingLevels = [0, 5, 4, 3, 2, 1];

  if (loading && items.length === 0) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", p: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5, width: "100%" }}>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1.5 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Typography sx={{ fontSize: "22px", fontWeight: 700, color: "var(--text-primary)" }}>
            Product Reviews
          </Typography>
          <Typography sx={{ fontSize: "13px", color: "var(--text-secondary)" }}>
            {allReviews.length} reviews
          </Typography>
        </Box>
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 1.5 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, bgcolor: "var(--bg-paper)", borderRadius: "50px", px: 1.5, py: 0.5, boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.08)", flex: 1, minWidth: 200, maxWidth: 300 }}>
          <Search sx={{ fontSize: 18, color: "var(--text-secondary)" }} />
          <InputBase
            placeholder="Search by name or product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ fontSize: "13px", color: "var(--text-secondary)", flex: 1 }}
          />
        </Box>

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <Select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            sx={{
              borderRadius: "8px",
              fontSize: "13px",
              color: "var(--text-secondary)",
              bgcolor: "var(--bg-paper)",
              "& .MuiOutlinedInput-notchedOutline": { borderColor: "var(--border)" },
            }}
          >
            <MenuItem value="date-desc" sx={{ fontSize: "13px" }}>Newest First</MenuItem>
            <MenuItem value="date-asc" sx={{ fontSize: "13px" }}>Oldest First</MenuItem>
            <MenuItem value="rating-desc" sx={{ fontSize: "13px" }}>Highest Rating</MenuItem>
            <MenuItem value="rating-asc" sx={{ fontSize: "13px" }}>Lowest Rating</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        {ratingLevels.map((level) => (
          <Box
            key={level}
            onClick={() => setRatingFilter(level)}
            sx={{
              px: 1.5,
              py: 0.75,
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: 600,
              border: ratingFilter === level ? "1px solid #4EA674" : "1px solid #E5E7EB",
              bgcolor: ratingFilter === level ? "#EAF8E7" : "white",
              color: ratingFilter === level ? "#4EA674" : "var(--text-secondary)",
              transition: "all 0.15s ease",
              "&:hover": {
                borderColor: "#4EA674",
                bgcolor: ratingFilter === level ? "#EAF8E7" : "var(--bg-hover)",
              },
            }}
          >
            {level === 0 ? "All" : `${level} ★`}
          </Box>
        ))}
      </Box>

      {processedReviews.length === 0 ? (
        <Box sx={{ p: 6, textAlign: "center" }}>
          <Typography sx={{ fontSize: "15px", color: "var(--text-secondary)" }}>
            No reviews found
          </Typography>
        </Box>
      ) : (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
          {processedReviews.map((r, i) => (
            <Paper
              key={`${r.productId}-${i}`}
              sx={{
                p: 2.5,
                borderRadius: "12px",
                boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.08)",
                transition: "box-shadow 0.2s ease",
                "&:hover": {
                  boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
                },
              }}
            >
              <Box sx={{ display: "flex", gap: 2, mb: 1.5 }}>
                <Link
                  href={`/product/${r.productId}`}
                  style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 1.5 }}
                >
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: "8px",
                      bgcolor: "var(--bg-subtle)",
                      overflow: "hidden",
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src={r.productThumbnail}
                      alt={r.productTitle}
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
                  <Typography sx={{ fontSize: "14px", fontWeight: 600, color: "#4EA674" }}>
                    {r.productTitle}
                  </Typography>
                </Link>
              </Box>

              <Divider sx={{ mb: 1.5 }} />

              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 1 }}>
                <Box sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
                  <Avatar
                    sx={{
                      width: 32,
                      height: 32,
                      bgcolor: "#4EA674",
                      fontSize: "13px",
                      fontWeight: 700,
                    }}
                  >
                    {r.review.reviewerName.charAt(0)}
                  </Avatar>
                  <Box>
                    <Typography sx={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>
                      {r.review.reviewerName}
                    </Typography>
                    <Typography sx={{ fontSize: "12px", color: "var(--text-muted)" }}>
                      {new Date(r.review.date).toLocaleDateString()}
                    </Typography>
                  </Box>
                </Box>
                <Rating value={r.review.rating} precision={0.5} readOnly size="small" />
              </Box>

              <Typography sx={{ fontSize: "14px", color: "var(--text-secondary)", mt: 1, lineHeight: 1.6 }}>
                {r.review.comment}
              </Typography>
            </Paper>
          ))}
        </Box>
      )}
    </Box>
  );
}
