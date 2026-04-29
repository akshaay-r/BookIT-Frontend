import { useEffect, useState } from "react";
import {
  Typography,
  Card,
  CardContent,
  Chip,
  Divider,
  Box,
  Collapse,
  IconButton,
  LinearProgress,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import InboxIcon from "@mui/icons-material/Inbox";
import DashboardLayout from "../../components/DashboardLayout";
import { buyerMenu } from "../../utlis/buyerMenu.js";
import API from "../../api/axios";

const STATUS_CONFIG = {
  pending: { color: "#FFD93D", bg: "#fff9e6", label: "Pending", step: 1 },
  confirmed: { color: "#74b9ff", bg: "#eef6ff", label: "Confirmed", step: 2 },
  shipped: { color: "#5C6BC0", bg: "#f0f2ff", label: "Shipped", step: 3 },
  delivered: { color: "#6BCB77", bg: "#f0fff4", label: "Delivered", step: 4 },
  cancelled: { color: "#FF6B6B", bg: "#fff5f5", label: "Cancelled", step: 0 },
};

const STEPS = ["Order Placed", "Confirmed", "Shipped", "Delivered"];

function OrderCard({ order }) {
  const [open, setOpen] = useState(false);
  const cfg = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;
  const progress = (cfg.step / 4) * 100;

  return (
    <Card
      sx={{
        mb: 2,
        borderRadius: "20px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
        border: "1px solid rgba(92,107,192,0.08)",
        overflow: "hidden",
      }}
    >
      {order.status !== "cancelled" && (
        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{
            height: 4,
            background: "#f0f2ff",
            "& .MuiLinearProgress-bar": { background: cfg.color },
          }}
        />
      )}
      <CardContent sx={{ p: 3 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          <Box>
            <Typography
              sx={{ fontWeight: 800, fontSize: 16, color: "#1a1a2e" }}
            >
              Order #{order._id.slice(-8).toUpperCase()}
            </Typography>
            <Typography sx={{ fontSize: 12, color: "#999", mt: 0.3 }}>
              Placed on{" "}
              {new Date(order.createdAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Chip
              label={cfg.label}
              sx={{
                background: cfg.bg,
                color: cfg.color,
                fontWeight: 700,
                fontSize: 12,
                border: `1px solid ${cfg.color}40`,
              }}
            />
            <IconButton
              size="small"
              onClick={() => setOpen(!open)}
              sx={{
                background: "#f8f9ff",
                transform: open ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.2s",
              }}
            >
              <ExpandMoreIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Box>
        </Box>

        <Box sx={{ display: "flex", gap: 3, mt: 2, flexWrap: "wrap" }}>
          <Box>
            <Typography
              sx={{
                fontSize: 11,
                color: "#aaa",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: 0.5,
              }}
            >
              Items
            </Typography>
            <Typography sx={{ fontWeight: 700, color: "#1a1a2e" }}>
              {order.items?.length} item{order.items?.length !== 1 ? "s" : ""}
            </Typography>
          </Box>
          <Box>
            <Typography
              sx={{
                fontSize: 11,
                color: "#aaa",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: 0.5,
              }}
            >
              Total
            </Typography>
            <Typography
              sx={{ fontWeight: 800, color: "#5C6BC0", fontSize: 17 }}
            >
              ₹{order.totalAmount?.toLocaleString()}
            </Typography>
          </Box>
          {order.deliveryDate && (
            <Box>
              <Typography
                sx={{
                  fontSize: 11,
                  color: "#aaa",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                }}
              >
                {order.status === "delivered"
                  ? "Delivered On"
                  : "Est. Delivery"}
              </Typography>
              <Typography sx={{ fontWeight: 700, color: "#1a1a2e" }}>
                {new Date(order.deliveryDate).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                })}
              </Typography>
            </Box>
          )}
        </Box>

        <Collapse in={open}>
          <Divider sx={{ my: 2 }} />
          {order.status !== "cancelled" && (
            <Box sx={{ mb: 3 }}>
              <Typography
                sx={{ fontWeight: 700, fontSize: 13, color: "#888", mb: 1.5 }}
              >
                TRACKING
              </Typography>
              <Box sx={{ display: "flex" }}>
                {STEPS.map((step, i) => {
                  const done = i < cfg.step;
                  const current = i === cfg.step - 1;
                  return (
                    <Box
                      key={step}
                      sx={{
                        flex: 1,
                        textAlign: "center",
                        position: "relative",
                      }}
                    >
                      {i > 0 && (
                        <Box
                          sx={{
                            position: "absolute",
                            top: 10,
                            left: "-50%",
                            right: "50%",
                            height: 2,
                            background: done || current ? cfg.color : "#eee",
                          }}
                        />
                      )}
                      <Box
                        sx={{
                          width: 22,
                          height: 22,
                          borderRadius: "50%",
                          mx: "auto",
                          mb: 0.5,
                          background: done || current ? cfg.color : "#eee",
                          border: current ? `3px solid ${cfg.color}40` : "none",
                          position: "relative",
                          zIndex: 1,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {done && (
                          <Box
                            sx={{
                              width: 8,
                              height: 8,
                              borderRadius: "50%",
                              background: "white",
                            }}
                          />
                        )}
                      </Box>
                      <Typography
                        sx={{
                          fontSize: 10,
                          color: done || current ? cfg.color : "#bbb",
                          fontWeight: current ? 700 : 400,
                        }}
                      >
                        {step}
                      </Typography>
                    </Box>
                  );
                })}
              </Box>
            </Box>
          )}

          <Typography
            sx={{ fontWeight: 700, fontSize: 13, color: "#888", mb: 1.5 }}
          >
            ITEMS
          </Typography>
          {order.items?.map((item, i) => (
            <Box
              key={i}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                p: 1.5,
                borderRadius: "12px",
                background: "#f8f9ff",
                mb: 1,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: "8px",
                    background: "#e8ecff",
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 18,
                  }}
                >
                  {item.productId?.image ? (
                    <Box
                      component="img"
                      src={item.productId.image}
                      sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  ) : (
                    "📦"
                  )}
                </Box>
                <Box>
                  <Typography
                    sx={{ fontWeight: 600, fontSize: 14, color: "#1a1a2e" }}
                  >
                    {item.productId?.name || "Product"}
                  </Typography>
                  <Typography sx={{ fontSize: 12, color: "#aaa" }}>
                    Qty: {item.quantity}
                  </Typography>
                </Box>
              </Box>
              <Typography sx={{ fontWeight: 700, color: "#5C6BC0" }}>
                ₹{(item.price * item.quantity).toLocaleString()}
              </Typography>
            </Box>
          ))}

          <Divider sx={{ my: 2 }} />
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography sx={{ fontWeight: 800 }}>Total Paid</Typography>
            <Typography
              sx={{ fontWeight: 800, fontSize: 18, color: "#5C6BC0" }}
            >
              ₹{order.totalAmount?.toLocaleString()}
            </Typography>
          </Box>
        </Collapse>
      </CardContent>
    </Card>
  );
}

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/orders/my")
      .then((res) => setOrders(res.data.order))
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout title="My Orders" menu={buyerMenu}>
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
            background: "#FF6B6B",
            display: "inline-block",
          }}
        />
        My Orders
        {orders.length > 0 && (
          <Chip
            label={`${orders.length} orders`}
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

      {loading ? (
        <Box sx={{ py: 4 }}>
          {[1, 2, 3].map((i) => (
            <Box
              key={i}
              sx={{
                height: 100,
                borderRadius: "20px",
                background: "#f0f2ff",
                mb: 2,
              }}
            />
          ))}
        </Box>
      ) : orders.length === 0 ? (
        <Box sx={{ textAlign: "center", py: 10 }}>
          <InboxIcon sx={{ fontSize: 80, color: "#ddd", mb: 2 }} />
          <Typography sx={{ color: "#aaa", fontSize: 18 }}>
            No orders yet
          </Typography>
          <Typography sx={{ color: "#ccc", fontSize: 14, mt: 1 }}>
            Your orders will appear here once you place them
          </Typography>
        </Box>
      ) : (
        orders.map((order) => <OrderCard key={order._id} order={order} />)
      )}
    </DashboardLayout>
  );
}
