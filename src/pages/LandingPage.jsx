import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Typography,
  Container,
  Grid,
  Avatar,
} from "@mui/material";

const features = [
  {
    icon: "🛍️",
    title: "Shop Everything",
    desc: "Thousands of products. One place.",
  },
  {
    icon: "⚡",
    title: "Fast Checkout",
    desc: "Order in seconds. No friction.",
  },
  {
    icon: "📦",
    title: "Track Orders",
    desc: "Real-time updates, doorstep to cart.",
  },
  {
    icon: "🏪",
    title: "Sell With Us",
    desc: "Reach thousands of buyers instantly.",
  },
];

const testimonials = [
  {
    name: "Aisha K.",
    role: "Buyer",
    avatar: "A",
    color: "#FF6B6B",
    text: "Checkout is so smooth and orders always arrive on time!",
  },
  {
    name: "Rahul M.",
    role: "Seller",
    avatar: "R",
    color: "#5C6BC0",
    text: "Set up my shop in minutes. Sales have been incredible.",
  },
  {
    name: "Priya S.",
    role: "Buyer",
    avatar: "P",
    color: "#1a1a2e",
    text: "Find literally anything on BookIt. Beautiful and intuitive.",
  },
];

const categories = [
  { label: "Electronics", emoji: "💻" },
  { label: "Fashion", emoji: "👗" },
  { label: "Home & Living", emoji: "🏠" },
  { label: "Books", emoji: "📚" },
  { label: "Sports", emoji: "⚽" },
  { label: "Beauty", emoji: "💄" },
];

const NAV_H = "64px";
const ACCENT = "#5C6BC0";
const RED = "#FF6B6B";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        fontFamily: "'DM Sans', sans-serif",
        overflowX: "hidden",
        background: "#fafafa",
      }}
    >
      {/* NAVBAR */}
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          height: NAV_H,
          display: "flex",
          alignItems: "center",
          px: { xs: 3, md: 8 },
          background: "rgba(250,250,250,0.95)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid #eee",
        }}
      >
        <Typography
          sx={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: 22,
            color: "#1a1a2e",
            flexGrow: 1,
            letterSpacing: "-0.5px",
          }}
        >
          book<span style={{ color: ACCENT }}>it</span>
          <span style={{ color: RED }}>.</span>
        </Typography>
        <Box sx={{ display: "flex", gap: 1.5 }}>
          <Button
            onClick={() => navigate("/login")}
            sx={{
              color: "#555",
              fontWeight: 600,
              fontSize: 14,
              borderRadius: "8px",
              px: 2,
              "&:hover": { background: "#f0f0f0" },
            }}
          >
            Login
          </Button>
          <Button
            onClick={() => navigate("/register")}
            variant="contained"
            sx={{
              background: "#1a1a2e",
              borderRadius: "8px",
              px: 2.5,
              fontWeight: 700,
              fontSize: 14,
              boxShadow: "none",
              "&:hover": { background: "#2d2d4e", boxShadow: "none" },
            }}
          >
            Get Started
          </Button>
        </Box>
      </Box>

      {/* HERO */}
      <Box
        sx={{
          minHeight: "100vh",
          pt: NAV_H,
          display: "flex",
          alignItems: "center",
          background: "#fafafa",
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid size={{ xs: 12, md: 7 }}>
              <Typography
                sx={{
                  display: "inline-block",
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: ACCENT,
                  mb: 3,
                  borderBottom: `2px solid ${ACCENT}`,
                  pb: 0.5,
                }}
              >
                Now open to all sellers
              </Typography>
              <Typography
                sx={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 800,
                  fontSize: { xs: 48, md: 80 },
                  lineHeight: 0.95,
                  color: "#1a1a2e",
                  letterSpacing: "-3px",
                  mb: 4,
                }}
              >
                Shop
                <br />
                smarter.
                <br />
                <span style={{ color: RED }}>Sell faster.</span>
              </Typography>
              <Typography
                sx={{
                  fontSize: 17,
                  color: "#666",
                  lineHeight: 1.7,
                  mb: 5,
                  maxWidth: 460,
                }}
              >
                India's boldest general marketplace — buy anything, sell
                everything, in one beautifully designed platform.
              </Typography>
              <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 7 }}>
                <Button
                  variant="contained"
                  size="large"
                  onClick={() => navigate("/register")}
                  sx={{
                    background: "#1a1a2e",
                    borderRadius: "8px",
                    px: 4,
                    py: 1.5,
                    fontSize: 15,
                    fontWeight: 700,
                    boxShadow: "none",
                    letterSpacing: "-0.3px",
                    "&:hover": { background: "#2d2d4e", boxShadow: "none" },
                  }}
                >
                  Start Shopping →
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  onClick={() => navigate("/login")}
                  sx={{
                    borderColor: "#ddd",
                    color: "#444",
                    borderRadius: "8px",
                    px: 4,
                    py: 1.5,
                    fontSize: 15,
                    fontWeight: 600,
                    "&:hover": { background: "#f5f5f5", borderColor: "#ccc" },
                  }}
                >
                  I'm a Seller
                </Button>
              </Box>

              {/* Stats */}
              <Box
                sx={{
                  display: "flex",
                  gap: 0,
                  borderTop: "1px solid #e8e8e8",
                  pt: 4,
                }}
              >
                {[
                  { num: "10K+", label: "Products" },
                  { num: "2K+", label: "Sellers" },
                  { num: "50K+", label: "Buyers" },
                ].map((s, i) => (
                  <Box
                    key={s.label}
                    sx={{
                      flex: 1,
                      borderRight: i < 2 ? "1px solid #e8e8e8" : "none",
                      pr: 3,
                      pl: i > 0 ? 3 : 0,
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "'Syne', sans-serif",
                        fontWeight: 800,
                        fontSize: 32,
                        color: "#1a1a2e",
                        lineHeight: 1,
                      }}
                    >
                      {s.num}
                    </Typography>
                    <Typography
                      sx={{
                        color: "#aaa",
                        fontSize: 13,
                        mt: 0.5,
                        fontWeight: 500,
                      }}
                    >
                      {s.label}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Grid>

            {/* Hero visual */}
            <Grid size={{ xs: 12, md: 5 }}>
              <Box
                sx={{
                  position: "relative",
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                {/* Main card */}
                <Box
                  sx={{
                    width: 260,
                    background: "white",
                    borderRadius: "16px",
                    p: 3,
                    border: "1px solid #eee",
                    boxShadow: "0 2px 40px rgba(0,0,0,0.08)",
                    animation: "float 3s ease-in-out infinite",
                    "@keyframes float": {
                      "0%,100%": { transform: "translateY(0)" },
                      "50%": { transform: "translateY(-10px)" },
                    },
                  }}
                >
                  <Box
                    sx={{
                      height: 140,
                      borderRadius: "10px",
                      mb: 2,
                      background: "#f5f5f5",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 56,
                    }}
                  >
                    🎧
                  </Box>
                  <Typography
                    sx={{ fontWeight: 700, fontSize: 15, color: "#1a1a2e" }}
                  >
                    Premium Headphones
                  </Typography>
                  <Typography sx={{ color: "#bbb", fontSize: 12, mb: 2 }}>
                    Electronics
                  </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography
                      sx={{ fontWeight: 800, fontSize: 20, color: "#1a1a2e" }}
                    >
                      ₹2,499
                    </Typography>
                    <Box
                      sx={{
                        background: "#1a1a2e",
                        color: "white",
                        borderRadius: "8px",
                        px: 2,
                        py: 0.7,
                        fontSize: 12,
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      Add to Cart
                    </Box>
                  </Box>
                </Box>
                {/* Badge */}
                <Box
                  sx={{
                    position: "absolute",
                    top: 0,
                    right: "5%",
                    background: "white",
                    borderRadius: "10px",
                    p: 1.5,
                    border: "1px solid #eee",
                    boxShadow: "0 4px 16px rgba(0,0,0,0.07)",
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    animation: "float 3.5s ease-in-out infinite 0.5s",
                  }}
                >
                  <span style={{ fontSize: 20 }}>⭐</span>
                  <Box>
                    <Typography
                      sx={{ fontWeight: 700, fontSize: 12, color: "#1a1a2e" }}
                    >
                      4.9 Rating
                    </Typography>
                    <Typography sx={{ fontSize: 10, color: "#bbb" }}>
                      12K reviews
                    </Typography>
                  </Box>
                </Box>
                {/* Order badge */}
                <Box
                  sx={{
                    position: "absolute",
                    bottom: "5%",
                    left: 0,
                    background: "#1a1a2e",
                    borderRadius: "10px",
                    p: 1.5,
                    animation: "float 4s ease-in-out infinite 1s",
                  }}
                >
                  <Typography
                    sx={{ fontWeight: 700, fontSize: 12, color: "white" }}
                  >
                    📦 Order Placed!
                  </Typography>
                  <Typography
                    sx={{ fontSize: 10, color: "rgba(255,255,255,0.5)" }}
                  >
                    Arrives in 5 days
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* CATEGORIES */}
      <Box sx={{ py: 10, background: "white", borderTop: "1px solid #eee" }}>
        <Container maxWidth="lg">
          <Typography
            sx={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: { xs: 28, md: 36 },
              color: "#1a1a2e",
              mb: 1,
              letterSpacing: "-1px",
            }}
          >
            Shop by Category
          </Typography>
          <Typography sx={{ color: "#aaa", mb: 6, fontSize: 15 }}>
            Find exactly what you're looking for
          </Typography>
          <Grid container spacing={2}>
            {categories.map((cat) => (
              <Grid size={{ xs: 6, sm: 4, md: 2 }} key={cat.label}>
                <Box
                  onClick={() => navigate("/register")}
                  sx={{
                    background: "#fafafa",
                    borderRadius: "12px",
                    p: 2.5,
                    textAlign: "center",
                    cursor: "pointer",
                    border: "1px solid #eee",
                    transition: "all 0.2s",
                    "&:hover": {
                      background: "#1a1a2e",
                      borderColor: "#1a1a2e",
                      "& .cat-label": { color: "white" },
                    },
                  }}
                >
                  <Typography sx={{ fontSize: 30, mb: 1 }}>
                    {cat.emoji}
                  </Typography>
                  <Typography
                    className="cat-label"
                    sx={{
                      fontWeight: 700,
                      fontSize: 12,
                      color: "#333",
                      transition: "color 0.2s",
                      letterSpacing: "0.3px",
                    }}
                  >
                    {cat.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* FEATURES */}
      <Box sx={{ py: 10, background: "#fafafa", borderTop: "1px solid #eee" }}>
        <Container maxWidth="lg">
          <Typography
            sx={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: { xs: 28, md: 36 },
              color: "#1a1a2e",
              mb: 1,
              letterSpacing: "-1px",
            }}
          >
            Why BookIt?
          </Typography>
          <Typography sx={{ color: "#aaa", mb: 6, fontSize: 15 }}>
            Built for buyers and sellers alike
          </Typography>
          <Grid container spacing={2}>
            {features.map((f, i) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={f.title}>
                <Box
                  sx={{
                    background: "white",
                    borderRadius: "12px",
                    p: 3,
                    border: "1px solid #eee",
                    height: "100%",
                    transition: "all 0.2s",
                    "&:hover": {
                      borderColor: "#1a1a2e",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  <Typography sx={{ fontSize: 28, mb: 2 }}>{f.icon}</Typography>
                  <Typography
                    sx={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 800,
                      fontSize: 16,
                      color: "#1a1a2e",
                      mb: 1,
                    }}
                  >
                    {f.title}
                  </Typography>
                  <Typography
                    sx={{ color: "#999", fontSize: 13, lineHeight: 1.7 }}
                  >
                    {f.desc}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* TESTIMONIALS */}
      <Box sx={{ py: 10, background: "white", borderTop: "1px solid #eee" }}>
        <Container maxWidth="lg">
          <Typography
            sx={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: { xs: 28, md: 36 },
              color: "#1a1a2e",
              mb: 1,
              letterSpacing: "-1px",
            }}
          >
            Loved by thousands
          </Typography>
          <Typography sx={{ color: "#aaa", mb: 6, fontSize: 15 }}>
            Don't take our word for it
          </Typography>
          <Grid container spacing={2}>
            {testimonials.map((t) => (
              <Grid size={{ xs: 12, md: 4 }} key={t.name}>
                <Box
                  sx={{
                    background: "#fafafa",
                    borderRadius: "12px",
                    p: 3,
                    border: "1px solid #eee",
                    height: "100%",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 36,
                      color: "#ddd",
                      lineHeight: 1,
                      mb: 2,
                      fontFamily: "Georgia, serif",
                    }}
                  >
                    "
                  </Typography>
                  <Typography
                    sx={{ color: "#444", fontSize: 14, lineHeight: 1.8, mb: 3 }}
                  >
                    {t.text}
                  </Typography>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                    <Avatar
                      sx={{
                        background: t.color,
                        width: 36,
                        height: 36,
                        fontSize: 14,
                        fontWeight: 700,
                      }}
                    >
                      {t.avatar}
                    </Avatar>
                    <Box>
                      <Typography
                        sx={{ fontWeight: 700, fontSize: 13, color: "#1a1a2e" }}
                      >
                        {t.name}
                      </Typography>
                      <Typography sx={{ fontSize: 11, color: "#bbb" }}>
                        {t.role}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA */}
      <Box sx={{ py: 14, background: "#1a1a2e", textAlign: "center" }}>
        <Container maxWidth="sm">
          <Typography
            sx={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: { xs: 36, md: 52 },
              color: "white",
              lineHeight: 1,
              letterSpacing: "-2px",
              mb: 2,
            }}
          >
            Ready to start
            <br />
            shopping?
          </Typography>
          <Typography
            sx={{ color: "rgba(255,255,255,0.4)", fontSize: 16, mb: 5 }}
          >
            Join thousands of happy buyers and sellers on BookIt.
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate("/register")}
            sx={{
              background: RED,
              borderRadius: "8px",
              px: 5,
              py: 1.8,
              fontSize: 16,
              fontWeight: 700,
              boxShadow: "none",
              "&:hover": { background: "#ff5252", boxShadow: "none" },
            }}
          >
            Create Free Account →
          </Button>
        </Container>
      </Box>

      {/* FOOTER */}
      <Box sx={{ background: "#111", py: 4, px: { xs: 3, md: 8 } }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            <Typography
              sx={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: 18,
                color: "white",
              }}
            >
              book<span style={{ color: ACCENT }}>it</span>
              <span style={{ color: RED }}>.</span>
            </Typography>
            <Typography sx={{ color: "#444", fontSize: 12 }}>
              © 2025 BookIt. All rights reserved.
            </Typography>
            <Box sx={{ display: "flex", gap: 3 }}>
              {["Privacy", "Terms", "Contact"].map((l) => (
                <Typography
                  key={l}
                  sx={{
                    color: "#555",
                    fontSize: 12,
                    cursor: "pointer",
                    "&:hover": { color: "white" },
                    transition: "color 0.2s",
                  }}
                >
                  {l}
                </Typography>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      <style>{`@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');`}</style>
    </Box>
  );
}
