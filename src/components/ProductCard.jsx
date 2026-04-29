import { useState } from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
  Chip,
  IconButton,
  Snackbar,
  Alert,
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import FavoriteIcon from "@mui/icons-material/Favorite";

export default function ProductCard({ product }) {
  const [wished, setWished] = useState(false);
  const [added, setAdded] = useState(false);
  const [snack, setSnack] = useState(false);

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((i) => i._id === product._id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    setAdded(true);
    setSnack(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <>
      <Card
        sx={{
          borderRadius: "20px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
          border: "1px solid rgba(92,107,192,0.08)",
          overflow: "hidden",
          transition: "all 0.25s",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: "0 12px 32px rgba(92,107,192,0.15)",
          },
          position: "relative",
        }}
      >
        <IconButton
          onClick={() => setWished(!wished)}
          sx={{
            position: "absolute",
            top: 10,
            right: 10,
            zIndex: 2,
            background: "white",
            width: 36,
            height: 36,
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            "&:hover": { background: "white" },
          }}
        >
          <FavoriteIcon
            sx={{ fontSize: 18, color: wished ? "#FF6B6B" : "#ddd" }}
          />
        </IconButton>

        <Box sx={{ position: "relative" }}>
          <CardMedia
            component="img"
            height="190"
            image={
              product.image ||
              `https://picsum.photos/seed/${product._id}/400/300`
            }
            alt={product.name}
            sx={{ objectFit: "cover" }}
          />
          {product.stock === 0 && (
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                background: "rgba(0,0,0,0.45)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Chip
                label="Out of Stock"
                sx={{ background: "#FF6B6B", color: "white", fontWeight: 700 }}
              />
            </Box>
          )}
        </Box>

        <CardContent sx={{ p: 2.5 }}>
          {product.category && (
            <Typography
              sx={{
                fontSize: 11,
                fontWeight: 700,
                color: "#5C6BC0",
                textTransform: "uppercase",
                letterSpacing: 0.5,
                mb: 0.5,
              }}
            >
              {product.category}
            </Typography>
          )}
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: 15,
              color: "#1a1a2e",
              mb: 0.5,
              overflow: "hidden",
              textOverflow: "ellipsis",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
            }}
          >
            {product.name}
          </Typography>
          {product.description && (
            <Typography
              sx={{
                fontSize: 12,
                color: "#999",
                mb: 1.5,
                overflow: "hidden",
                textOverflow: "ellipsis",
                display: "-webkit-box",
                WebkitLineClamp: 1,
                WebkitBoxOrient: "vertical",
              }}
            >
              {product.description}
            </Typography>
          )}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mt: 1,
            }}
          >
            <Typography
              sx={{ fontWeight: 800, fontSize: 20, color: "#5C6BC0" }}
            >
              ₹{product.price?.toLocaleString()}
            </Typography>
            <Button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              variant={added ? "outlined" : "contained"}
              startIcon={
                <ShoppingCartIcon sx={{ fontSize: "16px !important" }} />
              }
              sx={{
                borderRadius: "12px",
                px: 2,
                py: 1,
                fontSize: 13,
                fontWeight: 700,
                background: added ? "transparent" : "#5C6BC0",
                borderColor: added ? "#6BCB77" : undefined,
                color: added ? "#6BCB77" : "white",
                boxShadow: added ? "none" : "0 4px 12px rgba(92,107,192,0.3)",
                "&:hover": { background: added ? "transparent" : "#4a5ab5" },
              }}
            >
              {added ? "Added ✓" : "Add"}
            </Button>
          </Box>
        </CardContent>
      </Card>

      <Snackbar
        open={snack}
        autoHideDuration={2000}
        onClose={() => setSnack(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity="success"
          sx={{ borderRadius: "12px", fontWeight: 600 }}
        >
          {product.name} added to cart!
        </Alert>
      </Snackbar>
    </>
  );
}
