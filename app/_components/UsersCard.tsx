import { Box, Typography, Button, CircularProgress } from "@mui/material";
import { useSelector } from "react-redux";
import type { RootState } from "../lib/store";
import { ThreeDotsIcon } from "./icons";

const countryFlags: Record<string, string> = {
  "United States": "us", "Brazil": "br", "Australia": "au",
  "Canada": "ca", "France": "fr", "Germany": "de",
  "Japan": "jp", "China": "cn", "India": "in",
  "United Kingdom": "gb", "Italy": "it", "Spain": "es",
  "Mexico": "mx", "Russia": "ru", "South Korea": "kr",
  "Netherlands": "nl", "Sweden": "se", "Norway": "no",
  "Denmark": "dk", "Finland": "fi", "Poland": "pl",
  "Turkey": "tr", "Egypt": "eg", "South Africa": "za",
  "Argentina": "ar", "Chile": "cl", "Colombia": "co",
  "Nigeria": "ng", "Kenya": "ke", "Vietnam": "vn",
  "Thailand": "th", "Indonesia": "id", "Philippines": "ph",
  "Pakistan": "pk", "Bangladesh": "bd", "Iran": "ir",
  "Iraq": "iq", "Saudi Arabia": "sa", "UAE": "ae",
  "Israel": "il", "Switzerland": "ch", "Austria": "at",
  "Belgium": "be", "Portugal": "pt", "Greece": "gr",
  "Czech Republic": "cz", "Hungary": "hu", "Romania": "ro",
  "Ukraine": "ua", "Morocco": "ma",
};

export default function UsersCard() {
  const { users, total, loading } = useSelector((s: RootState) => s.users);
  const { items } = useSelector((s: RootState) => s.products);
  const displayTotal = loading ? "…" : total.toLocaleString();

  const countries = (() => {
    if (!users.length) return [];
    const groups: Record<string, typeof users> = {};
    users.forEach((u) => {
      const c = u.address.country;
      if (!groups[c]) groups[c] = [];
      groups[c].push(u);
    });
    const salesPerUser = items.length > 0
      ? items.reduce((map, p, i) => {
          const user = users[i % users.length];
          const c = user.address.country;
          map[c] = (map[c] || 0) + p.price;
          return map;
        }, {} as Record<string, number>)
      : {};
    const totalSales = Object.values(salesPerUser).reduce((s, v) => s + v, 0) || 1;
    return Object.entries(groups)
      .sort((a, b) => b[1].length - a[1].length)
      .slice(0, 3)
      .map(([name, userList]) => {
        const countrySales = salesPerUser[name] || 0;
        const isUp = userList.length > groups[Object.keys(groups)[0]].length / 2;
        return {
          flag: countryFlags[name] ? `https://flagcdn.com/w40/${countryFlags[name]}.png` : "",
          name: name.length > 12 ? name.slice(0, 10) + "..." : name,
          value: `${(countrySales / 1000).toFixed(1)}k`,
          percentage: `${((countrySales / totalSales) * 100).toFixed(1)}%`,
          up: isUp,
        };
      });
  })();

  const bars = (() => {
    const BAR_COUNT = 24;
    return Array.from({ length: BAR_COUNT }, (_, i) => {
      const count = users.filter((u) => u.id % BAR_COUNT === i).length;
      return Math.max(1, Math.min(8, count));
    });
  })();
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
        height: "100%",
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
          sx={{ fontSize: "12px", fontWeight: 600, color: "#6467F2" }}
        >
          Users in last 30 minutes
        </Typography>
        <ThreeDotsIcon />
      </Box>

      {/* Big Number */}
      <Box>
        <Typography
          sx={{ fontSize: "24px", fontWeight: 700, color: "var(--text-primary)" }}
        >
          {displayTotal}
        </Typography>
        <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)" }}>
          Registered users
        </Typography>
      </Box>

      {/* Bar Chart */}
      <Box
        sx={{ display: "flex", alignItems: "flex-end", gap: "2px", height: { xs: 32, sm: 48 } }}
      >
        {bars.map((bar, i) => (
          <Box
            key={i}
            sx={{
              flex: 1,
              borderRadius: "2px",
              height: `${bar * 12}%`,
              bgcolor: "#4EA674",
            }}
          />
        ))}
      </Box>

      {/* Sales by Country */}
      <Box>
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
          <Typography
            sx={{ fontSize: "12px", fontWeight: 600, color: "var(--text-primary)" }}
          >
            Sales by Country
          </Typography>
          <Typography
            sx={{ fontSize: "12px", fontWeight: 600, color: "var(--text-primary)" }}
          >
            Sales
          </Typography>
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
          {countries.map((country) => (
            <Box
              key={country.name}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Box sx={{ width: { xs: 24, sm: 32 }, height: { xs: 24, sm: 32 }, flexShrink: 0 }}>
                  {country.flag ? (
                    <img
                      src={country.flag}
                      alt={country.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        borderRadius: "50%",
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    <Box sx={{ width: "100%", height: "100%", borderRadius: "50%", bgcolor: "#EAF8E7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: 700, color: "#4EA674" }}>
                      {country.name.charAt(0).toUpperCase()}
                    </Box>
                  )}
                </Box>
                <Box>
                  <Typography
                    sx={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}
                  >
                    {country.value}
                  </Typography>
                  <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)" }}>
                    {country.name}
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Box
                  sx={{
                    width: { xs: 40, sm: 64 },
                    height: 4,
                    borderRadius: "50px",
                    bgcolor: "#6467F2",
                  }}
                />
                <Typography
                  sx={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: country.up ? "#4EA674" : "#EF4343",
                  }}
                >
                  {country.up ? "↑" : "↓"} {country.percentage}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {/* View Insight Button */}
      <Button
        variant="outlined"
        fullWidth
        sx={{
          borderRadius: "50px",
          borderColor: "#6467F2",
          color: "#6467F2",
          mt: "auto",
        }}
      >
        View Insight
      </Button>
    </Box>
  );
}
