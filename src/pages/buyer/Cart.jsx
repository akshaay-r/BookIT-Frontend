import { useEffect, useState } from "react";
import {
  Typography,
  Card,
  CardContent,
  Button,
  Box,
  Divider,
  IconButton,
  Chip,
  Snackbar,
  Alert,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import DashboardLayout from "../../components/DashboardLayout";
import { buyerMenu } from "../../utlis/buyerMenu.js";
import API from "../../api/axios";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const [snack, setSnack] = useState({
    open: false,
    msg: "",
    severity: "success",
  });
  const navigate = useNavigate();

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem("cart")) || []);
  }, []);

  const saveCart = (updated) => {
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const updateQty = (id, delta) => {
    const updated = cart
      .map((i) => (i._id === id ? { ...i, qty: i.qty + delta } : i))
      .filter((i) => i.qty > 0);
    saveCart(updated);
  };

  const removeItem = (id) => saveCart(cart.filter((i) => i._id !== id));
  const clearCart = () => saveCart([]);

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = subtotal > 999 ? 0 : 49;
  const total = subtotal + shipping;

  const placeOrder = async () => {
    if (cart.length === 0) return;
    setLoading(true);
    try {
      const items = cart.map((i) => ({
        product: i._id,
        quantity: i.qty,
        price: i.price,
      }));
      await API.post("/orders", { items, totalAmount: total });
      clearCart();
      setSnack({
        open: true,
        msg: "Order placed successfully! 🎉",
        severity: "success",
      });
      setTimeout(() => navigate("/orders"), 1500);
    } catch (err) {
      console.error("ORDER ERROR:", err.message);
      setSnack({
        open: true,
        msg: "Order failed. Please try again.",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout title="My Cart" menu={buyerMenu}>
      <Typography
        variant="h5"
        sx={{
          fontWeight: 800,
          mb: 3,
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Box
          sx={{
            width: 6,
            height: 28,
            borderRadius: 1,
            background: "#FFD93D",
            display: "inline-block",
          }}
        />
        My Cart
        {cart.length > 0 && (
          <Chip
            label={`${cart.length} items`}
            size="small"
            sx={{
              ml: 1,
              background: "rgba(92,107,192,0.1)",
              color: "#5C6BC0",
              fontWeight: 700,
            }}
          />
        )}
      </Typography>

      {cart.length === 0 ? (
        <Box sx={{ textAlign: "center", py: 10 }}>
          <ShoppingCartIcon sx={{ fontSize: 80, color: "#ddd", mb: 2 }} />
          <Typography sx={{ color: "#aaa", fontSize: 18, mb: 3 }}>
            Your cart is empty
          </Typography>
          <Button
            variant="contained"
            onClick={() => navigate("/home")}
            sx={{
              borderRadius: "20px",
              px: 4,
              background: "#5C6BC0",
              fontWeight: 700,
            }}
          >
            Start Shopping
          </Button>
        </Box>
      ) : (
        <Box
          sx={{
            display: "flex",
            gap: 3,
            flexWrap: { xs: "wrap", md: "nowrap" },
          }}
        >
          {/* Cart Items */}
          <Box sx={{ flex: 1 }}>
            {cart.map((item) => (
              <Card
                key={item._id}
                sx={{
                  mb: 2,
                  borderRadius: "16px",
                  boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
                  border: "1px solid rgba(92,107,192,0.08)",
                }}
              >
                <CardContent>
                  <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                    <Box
                      component="img"
                      src={
                        item.image ||
                        `https://picsum.photos/seed/${item._id}/100/100`
                      }
                      alt={item.name}
                      sx={{
                        width: 80,
                        height: 80,
                        borderRadius: "12px",
                        objectFit: "cover",
                        flexShrink: 0,
                      }}
                    />
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography
                        sx={{ fontWeight: 700, fontSize: 15, color: "#1a1a2e" }}
                      >
                        {item.name}
                      </Typography>
                      <Typography
                        sx={{
                          color: "#5C6BC0",
                          fontWeight: 800,
                          fontSize: 17,
                          mt: 0.5,
                        }}
                      >
                        ₹{(item.price * item.qty).toLocaleString()}
                      </Typography>
                      <Typography sx={{ color: "#bbb", fontSize: 12 }}>
                        ₹{item.price} each
                      </Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <IconButton
                        size="small"
                        onClick={() => updateQty(item._id, -1)}
                        sx={{
                          background: "#f0f2ff",
                          "&:hover": { background: "#e3e8ff" },
                        }}
                      >
                        <RemoveIcon sx={{ fontSize: 16 }} />
                      </IconButton>
                      <Typography
                        sx={{
                          fontWeight: 700,
                          minWidth: 24,
                          textAlign: "center",
                        }}
                      >
                        {item.qty}
                      </Typography>
                      <IconButton
                        size="small"
                        onClick={() => updateQty(item._id, 1)}
                        sx={{
                          background: "#f0f2ff",
                          "&:hover": { background: "#e3e8ff" },
                        }}
                      >
                        <AddIcon sx={{ fontSize: 16 }} />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => removeItem(item._id)}
                        sx={{
                          ml: 1,
                          color: "#FF6B6B",
                          background: "#fff5f5",
                          "&:hover": { background: "#ffe0e0" },
                        }}
                      >
                        <DeleteIcon sx={{ fontSize: 18 }} />
                      </IconButton>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            ))}
            <Button
              variant="text"
              color="error"
              onClick={clearCart}
              sx={{ mt: 1, fontWeight: 600 }}
            >
              Clear Cart
            </Button>
          </Box>

          {/* Order Summary */}
          <Box sx={{ width: { xs: "100%", md: 320 }, flexShrink: 0 }}>
            <Card
              sx={{
                borderRadius: "20px",
                p: 3,
                boxShadow: "0 8px 30px rgba(92,107,192,0.12)",
                border: "1px solid rgba(92,107,192,0.1)",
                position: "sticky",
                top: 80,
              }}
            >
              <Typography
                sx={{ fontWeight: 800, fontSize: 18, mb: 3, color: "#1a1a2e" }}
              >
                Order Summary
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  mb: 1.5,
                }}
              >
                <Typography sx={{ color: "#666" }}>
                  Subtotal ({cart.length} items)
                </Typography>
                <Typography sx={{ fontWeight: 600 }}>
                  ₹{subtotal.toLocaleString()}
                </Typography>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  mb: 1.5,
                }}
              >
                <Typography sx={{ color: "#666" }}>Shipping</Typography>
                <Typography
                  sx={{
                    fontWeight: 600,
                    color: shipping === 0 ? "#6BCB77" : "#333",
                  }}
                >
                  {shipping === 0 ? "FREE" : `₹${shipping}`}
                </Typography>
              </Box>
              {shipping > 0 && (
                <Box
                  sx={{
                    background: "#fff9e6",
                    borderRadius: "10px",
                    p: 1.5,
                    mb: 2,
                    border: "1px solid #FFD93D40",
                  }}
                >
                  <Typography sx={{ fontSize: 12, color: "#b8870a" }}>
                    🎁 Add ₹{(1000 - subtotal).toLocaleString()} more for FREE
                    shipping!
                  </Typography>
                </Box>
              )}
              <Divider sx={{ my: 2 }} />
              <Box
                sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}
              >
                <Typography sx={{ fontWeight: 800, fontSize: 17 }}>
                  Total
                </Typography>
                <Typography
                  sx={{ fontWeight: 800, fontSize: 20, color: "#5C6BC0" }}
                >
                  ₹{total.toLocaleString()}
                </Typography>
              </Box>
              <Button
                fullWidth
                variant="contained"
                onClick={placeOrder}
                disabled={loading}
                sx={{
                  borderRadius: "14px",
                  py: 1.8,
                  fontSize: 15,
                  fontWeight: 700,
                  background: "#5C6BC0",
                  boxShadow: "0 6px 20px rgba(92,107,192,0.4)",
                  "&:hover": {
                    background: "#4a5ab5",
                    transform: "translateY(-1px)",
                  },
                }}
              >
                {loading ? "Placing Order..." : "Place Order →"}
              </Button>
              <Typography
                sx={{ textAlign: "center", fontSize: 12, color: "#bbb", mt: 2 }}
              >
                🔒 Secure checkout • Estimated delivery in 5 days
              </Typography>
            </Card>
          </Box>
        </Box>
      )}

      <Snackbar
        open={snack.open}
        autoHideDuration={3000}
        onClose={() => setSnack({ ...snack, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={snack.severity}
          sx={{ borderRadius: "12px", fontWeight: 600 }}
        >
          {snack.msg}
        </Alert>
      </Snackbar>
    </DashboardLayout>
  );
}
