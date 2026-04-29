import { useEffect, useState } from "react";
import { getSellerOrders, updateOrderStatus } from "../../api/orderServices";

// ── constants ──────────────────────────────────────────────────────────────
const STATUSES = ["pending", "processing", "shipped", "delivered"];

const STATUS_META = {
  pending: {
    color: "#F59E0B",
    bg: "rgba(245,158,11,0.12)",
    border: "rgba(245,158,11,0.3)",
    dot: "#F59E0B",
    label: "Pending",
  },
  processing: {
    color: "#06B6D4",
    bg: "rgba(6,182,212,0.12)",
    border: "rgba(6,182,212,0.3)",
    dot: "#06B6D4",
    label: "Processing",
  },
  shipped: {
    color: "#7C3AED",
    bg: "rgba(124,58,237,0.12)",
    border: "rgba(124,58,237,0.3)",
    dot: "#7C3AED",
    label: "Shipped",
  },
  delivered: {
    color: "#10B981",
    bg: "rgba(16,185,129,0.12)",
    border: "rgba(16,185,129,0.3)",
    dot: "#10B981",
    label: "Delivered",
  },
};

// ── helpers ────────────────────────────────────────────────────────────────
const fmt = (d) =>
  new Date(d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
const timeAgo = (d) => {
  const diff = Date.now() - new Date(d);
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
};

// ── sub-components ─────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const m = STATUS_META[status] || STATUS_META.pending;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "4px 12px",
        borderRadius: 20,
        background: m.bg,
        border: `1px solid ${m.border}`,
        color: m.color,
        fontSize: 12,
        fontWeight: 700,
        textTransform: "capitalize",
        letterSpacing: 0.4,
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: m.dot,
          flexShrink: 0,
        }}
      />
      {m.label}
    </span>
  );
}

function StatusStepper({ current }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
      {STATUSES.map((s, i) => {
        const idx = STATUSES.indexOf(current);
        const done = i <= idx;
        const m = STATUS_META[s];
        return (
          <div key={s} style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                flexShrink: 0,
                background: done ? m.dot : "rgba(255,255,255,0.12)",
                border: `2px solid ${done ? m.dot : "rgba(255,255,255,0.15)"}`,
                transition: "all 0.3s",
              }}
            />
            {i < STATUSES.length - 1 && (
              <div
                style={{
                  width: 32,
                  height: 2,
                  background:
                    i < idx
                      ? STATUS_META[STATUSES[i + 1]].dot
                      : "rgba(255,255,255,0.1)",
                  transition: "background 0.3s",
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function OrderCard({ order, onStatusChange }) {
  const [updating, setUpdating] = useState(false);
  const [open, setOpen] = useState(false);
  const m = STATUS_META[order.status] || STATUS_META.pending;

  const handleStatus = async (newStatus) => {
    if (newStatus === order.status) return;
    setUpdating(true);
    try {
      await onStatusChange(order._id, newStatus);
    } finally {
      setUpdating(false);
    }
  };

  const sellerTotal = order.items.reduce(
    (s, i) => s + i.price * (i.quantity || 1),
    0,
  );

  return (
    <div
      style={{
        background: "#1C1C26",
        borderRadius: 16,
        border: `1px solid ${open ? m.border : "rgba(255,255,255,0.07)"}`,
        overflow: "hidden",
        transition: "border-color 0.2s",
      }}
    >
      {/* ── header row ── */}
      <div
        onClick={() => setOpen((o) => !o)}
        style={{
          padding: "18px 22px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: 16,
          flexWrap: "wrap",
          userSelect: "none",
        }}
      >
        {/* Order ID + time */}
        <div style={{ flex: "1 1 160px", minWidth: 0 }}>
          <div
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: "#fff",
              marginBottom: 3,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            #{order._id.slice(-8).toUpperCase()}
          </div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>
            {fmt(order.createdAt)} · {timeAgo(order.createdAt)}
          </div>
        </div>

        {/* Buyer */}
        <div
          style={{
            flex: "1 1 140px",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: "50%",
              flexShrink: 0,
              background: "rgba(124,58,237,0.25)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              fontWeight: 700,
              color: "#A78BFA",
            }}
          >
            {order.buyer?.name?.[0]?.toUpperCase() || "?"}
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>
              {order.buyer?.name || "Unknown"}
            </div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)" }}>
              {order.buyer?.email}
            </div>
          </div>
        </div>

        {/* Items count */}
        <div style={{ flex: "0 0 80px", textAlign: "center" }}>
          <div style={{ fontSize: 18, fontWeight: 800, color: "#fff" }}>
            {order.items.length}
          </div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)" }}>
            item{order.items.length !== 1 ? "s" : ""}
          </div>
        </div>

        {/* Seller total */}
        <div style={{ flex: "0 0 100px", textAlign: "right" }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#7C3AED" }}>
            ₹{sellerTotal.toLocaleString()}
          </div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)" }}>
            your items
          </div>
        </div>

        {/* Status badge */}
        <StatusBadge status={order.status} />

        {/* Chevron */}
        <div
          style={{
            fontSize: 14,
            color: "rgba(255,255,255,0.3)",
            transform: open ? "rotate(180deg)" : "none",
            transition: "transform 0.2s",
          }}
        >
          ▼
        </div>
      </div>

      {/* ── expanded body ── */}
      {open && (
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            padding: "20px 22px",
          }}
        >
          {/* Progress stepper */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 20,
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <StatusStepper current={order.status} />
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>
              Updated {timeAgo(order.updatedAt)}
            </div>
          </div>

          {/* Items list */}
          <div style={{ marginBottom: 20 }}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: "rgba(255,255,255,0.35)",
                letterSpacing: 0.8,
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              Your Items in This Order
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {order.items.map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "10px 14px",
                    borderRadius: 10,
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.05)",
                  }}
                >
                  {/* Thumbnail */}
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 8,
                      flexShrink: 0,
                      background: "#0F0F14",
                      overflow: "hidden",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {item.product?.image ? (
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    ) : (
                      <span style={{ fontSize: 20 }}>🛍️</span>
                    )}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: "#fff",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.product?.name || "Product"}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: "rgba(255,255,255,0.4)",
                        marginTop: 2,
                      }}
                    >
                      Qty: {item.quantity || 1} × ₹
                      {item.price?.toLocaleString()}
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 800,
                      color: "#7C3AED",
                      flexShrink: 0,
                    }}
                  >
                    ₹{((item.quantity || 1) * item.price).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Status update */}
          <div>
            <div
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: "rgba(255,255,255,0.35)",
                letterSpacing: 0.8,
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              Update Status
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {STATUSES.map((s) => {
                const sm = STATUS_META[s];
                const isCurr = order.status === s;
                return (
                  <button
                    key={s}
                    onClick={() => handleStatus(s)}
                    disabled={updating || isCurr}
                    style={{
                      padding: "8px 16px",
                      borderRadius: 10,
                      cursor: isCurr ? "default" : "pointer",
                      border: `1px solid ${isCurr ? sm.border : "rgba(255,255,255,0.1)"}`,
                      background: isCurr ? sm.bg : "transparent",
                      color: isCurr ? sm.color : "rgba(255,255,255,0.4)",
                      fontSize: 13,
                      fontWeight: 600,
                      textTransform: "capitalize",
                      opacity: updating ? 0.5 : 1,
                      transition: "all 0.15s",
                    }}
                    onMouseEnter={(e) => {
                      if (!isCurr) {
                        e.currentTarget.style.borderColor = sm.border;
                        e.currentTarget.style.color = sm.color;
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isCurr) {
                        e.currentTarget.style.borderColor =
                          "rgba(255,255,255,0.1)";
                        e.currentTarget.style.color = "rgba(255,255,255,0.4)";
                      }
                    }}
                  >
                    {isCurr && "✓ "}
                    {sm.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── main page ──────────────────────────────────────────────────────────────
export default function SellerOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    getSellerOrders()
      .then((r) => setOrders(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    await updateOrderStatus(orderId, newStatus);
    setOrders((os) =>
      os.map((o) =>
        o._id === orderId
          ? { ...o, status: newStatus, updatedAt: new Date().toISOString() }
          : o,
      ),
    );
  };

  const filtered = orders.filter((o) => {
    const matchSearch =
      o._id.toLowerCase().includes(search.toLowerCase()) ||
      o.buyer?.name?.toLowerCase().includes(search.toLowerCase()) ||
      o.buyer?.email?.toLowerCase().includes(search.toLowerCase()) ||
      o.items.some((i) =>
        i.product?.name?.toLowerCase().includes(search.toLowerCase()),
      );
    const matchStatus = statusFilter === "all" || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  // Summary stats
  const stats = STATUSES.reduce((acc, s) => {
    acc[s] = orders.filter((o) => o.status === s).length;
    return acc;
  }, {});
  const totalRevenue = orders.reduce(
    (s, o) =>
      s + o.items.reduce((is, i) => is + i.price * (i.quantity || 1), 0),
    0,
  );

  return (
    <div style={{ padding: "40px 40px 60px" }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <h1
          style={{
            margin: 0,
            fontSize: 26,
            fontWeight: 800,
            color: "#fff",
            letterSpacing: -0.5,
          }}
        >
          Orders
        </h1>
        <p
          style={{
            margin: "6px 0 0",
            color: "rgba(255,255,255,0.4)",
            fontSize: 14,
          }}
        >
          Orders containing your products.
        </p>
      </div>

      {/* Stat strip */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
          gap: 12,
          marginBottom: 28,
        }}
      >
        <div
          style={{
            background: "#1C1C26",
            borderRadius: 12,
            padding: "14px 18px",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <div
            style={{
              fontSize: 11,
              color: "rgba(255,255,255,0.35)",
              marginBottom: 4,
              textTransform: "uppercase",
              letterSpacing: 0.8,
            }}
          >
            Total Orders
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: "#fff" }}>
            {orders.length}
          </div>
        </div>
        {STATUSES.map((s) => {
          const m = STATUS_META[s];
          return (
            <div
              key={s}
              style={{
                background: "#1C1C26",
                borderRadius: 12,
                padding: "14px 18px",
                border: `1px solid ${stats[s] > 0 ? m.border : "rgba(255,255,255,0.07)"}`,
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  color: "rgba(255,255,255,0.35)",
                  marginBottom: 4,
                  textTransform: "uppercase",
                  letterSpacing: 0.8,
                }}
              >
                {m.label}
              </div>
              <div
                style={{
                  fontSize: 24,
                  fontWeight: 800,
                  color: stats[s] > 0 ? m.color : "rgba(255,255,255,0.3)",
                }}
              >
                {stats[s]}
              </div>
            </div>
          );
        })}
        <div
          style={{
            background: "#1C1C26",
            borderRadius: 12,
            padding: "14px 18px",
            border: "1px solid rgba(124,58,237,0.25)",
          }}
        >
          <div
            style={{
              fontSize: 11,
              color: "rgba(255,255,255,0.35)",
              marginBottom: 4,
              textTransform: "uppercase",
              letterSpacing: 0.8,
            }}
          >
            Revenue
          </div>
          <div style={{ fontSize: 20, fontWeight: 800, color: "#7C3AED" }}>
            ₹{totalRevenue.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div
        style={{ display: "flex", gap: 10, marginBottom: 24, flexWrap: "wrap" }}
      >
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search order ID, buyer, product..."
          style={{
            flex: 1,
            minWidth: 200,
            padding: "9px 14px",
            borderRadius: 10,
            background: "#1C1C26",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#fff",
            fontSize: 13,
            outline: "none",
          }}
        />
        {["all", ...STATUSES].map((s) => {
          const m = STATUS_META[s];
          const active = statusFilter === s;
          return (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              style={{
                padding: "9px 16px",
                borderRadius: 10,
                cursor: "pointer",
                border: `1px solid ${active ? m?.border || "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.1)"}`,
                background: active
                  ? m?.bg || "rgba(255,255,255,0.08)"
                  : "transparent",
                color: active ? m?.color || "#fff" : "rgba(255,255,255,0.4)",
                fontSize: 13,
                fontWeight: 600,
                textTransform: "capitalize",
              }}
            >
              {s === "all" ? "All" : m.label}
            </button>
          );
        })}
      </div>

      {/* Order list */}
      {loading ? (
        <div
          style={{
            textAlign: "center",
            padding: "60px 0",
            color: "rgba(255,255,255,0.3)",
            fontSize: 14,
          }}
        >
          Loading orders...
        </div>
      ) : filtered.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "70px 20px",
            background: "#1C1C26",
            borderRadius: 16,
            border: "1px dashed rgba(124,58,237,0.25)",
          }}
        >
          <div style={{ fontSize: 40, marginBottom: 12 }}>📋</div>
          <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 14 }}>
            {search || statusFilter !== "all"
              ? "No orders match your filters."
              : "No orders yet — they'll appear here once buyers purchase your products."}
          </div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {filtered.map((order) => (
            <OrderCard
              key={order._id}
              order={order}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}
    </div>
  );
}
