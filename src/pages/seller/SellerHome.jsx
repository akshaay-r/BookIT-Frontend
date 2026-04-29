import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyProducts } from "../../api/services";
import { getSellerOrders } from "../../api/orderServices";
import { useAuth } from "../../context/AuthContext";

const STATUS_COLORS = {
  pending: "#F59E0B",
  processing: "#06B6D4",
  shipped: "#7C3AED",
  delivered: "#10B981",
};

const PageHeader = ({ title, subtitle }) => (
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
      {title}
    </h1>
    <p
      style={{
        margin: "6px 0 0",
        color: "rgba(255,255,255,0.4)",
        fontSize: 14,
      }}
    >
      {subtitle}
    </p>
  </div>
);

const StatCard = ({ label, value, sub, accent }) => (
  <div
    style={{
      background: "#1C1C26",
      borderRadius: 16,
      border: "1px solid rgba(255,255,255,0.07)",
      padding: "22px 24px",
      position: "relative",
      overflow: "hidden",
    }}
  >
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        background: accent,
        borderRadius: "16px 16px 0 0",
      }}
    />
    <div
      style={{
        fontSize: 13,
        color: "rgba(255,255,255,0.4)",
        fontWeight: 500,
        marginBottom: 10,
      }}
    >
      {label}
    </div>
    <div
      style={{
        fontSize: 34,
        fontWeight: 800,
        color: "#fff",
        letterSpacing: -1,
      }}
    >
      {value}
    </div>
    {sub && (
      <div
        style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", marginTop: 6 }}
      >
        {sub}
      </div>
    )}
  </div>
);

export default function SellerHome() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([getMyProducts(), getSellerOrders()])
      .then(([pr, or]) => {
        setProducts(pr.data);
        setOrders(or.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const totalValue = products.reduce((s, p) => s + (p.price || 0), 0);
  const pendingCount = orders.filter((o) => o.status === "pending").length;
  const revenue = orders.reduce(
    (s, o) =>
      s + o.items.reduce((is, i) => is + i.price * (i.quantity || 1), 0),
    0,
  );

  return (
    <div style={{ padding: "40px 40px 60px" }}>
      <PageHeader
        title={`Welcome back, ${user?.name?.split(" ")[0] || "Seller"} 👋`}
        subtitle="Here's what's happening with your store today."
      />

      {/* Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
          gap: 16,
          marginBottom: 40,
        }}
      >
        <StatCard
          label="Total Products"
          value={loading ? "—" : products.length}
          accent="#7C3AED"
          sub="Listed in store"
        />
        <StatCard
          label="Total Orders"
          value={loading ? "—" : orders.length}
          accent="#06B6D4"
          sub="All time"
        />
        <StatCard
          label="Pending Orders"
          value={loading ? "—" : pendingCount}
          accent="#F59E0B"
          sub="Need attention"
        />
        <StatCard
          label="Revenue"
          value={loading ? "—" : `₹${revenue.toLocaleString()}`}
          accent="#10B981"
          sub="From your items"
        />
      </div>

      {/* Recent Orders */}
      <div style={{ marginBottom: 36 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <h2
            style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#fff" }}
          >
            Recent Orders
          </h2>
          <button
            onClick={() => navigate("/seller/orders")}
            style={{
              background: "none",
              border: "none",
              color: "#7C3AED",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              padding: 0,
            }}
          >
            View all →
          </button>
        </div>

        {loading ? (
          <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 14 }}>
            Loading...
          </div>
        ) : orders.length === 0 ? (
          <div
            style={{
              padding: "30px 20px",
              textAlign: "center",
              background: "#1C1C26",
              borderRadius: 14,
              border: "1px dashed rgba(124,58,237,0.2)",
              color: "rgba(255,255,255,0.35)",
              fontSize: 14,
            }}
          >
            No orders yet — they'll show up here once buyers purchase your
            products.
          </div>
        ) : (
          <div
            style={{
              background: "#1C1C26",
              borderRadius: 14,
              border: "1px solid rgba(255,255,255,0.07)",
              overflow: "hidden",
            }}
          >
            {orders.slice(0, 5).map((o, i) => {
              const sc = STATUS_COLORS[o.status] || "#888";
              const itemsTotal = o.items.reduce(
                (s, it) => s + it.price * (it.quantity || 1),
                0,
              );
              return (
                <div
                  key={o._id}
                  onClick={() => navigate("/seller/orders")}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "13px 18px",
                    borderBottom:
                      i < Math.min(orders.length, 5) - 1
                        ? "1px solid rgba(255,255,255,0.04)"
                        : "none",
                    cursor: "pointer",
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background =
                      "rgba(255,255,255,0.02)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "transparent")
                  }
                >
                  <div
                    style={{
                      flex: 1,
                      fontSize: 13,
                      fontWeight: 600,
                      color: "#fff",
                    }}
                  >
                    #{o._id.slice(-6).toUpperCase()}
                    <span
                      style={{
                        fontWeight: 400,
                        color: "rgba(255,255,255,0.4)",
                        marginLeft: 8,
                      }}
                    >
                      {o.buyer?.name}
                    </span>
                  </div>
                  <div
                    style={{ fontSize: 13, color: "rgba(255,255,255,0.45)" }}
                  >
                    {o.items.length} item{o.items.length !== 1 ? "s" : ""}
                  </div>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 700,
                      color: "#7C3AED",
                      minWidth: 70,
                      textAlign: "right",
                    }}
                  >
                    ₹{itemsTotal.toLocaleString()}
                  </div>
                  <span
                    style={{
                      padding: "3px 10px",
                      borderRadius: 20,
                      fontSize: 11,
                      fontWeight: 700,
                      textTransform: "capitalize",
                      letterSpacing: 0.4,
                      background: `${sc}18`,
                      color: sc,
                      border: `1px solid ${sc}44`,
                    }}
                  >
                    {o.status}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Recent Products */}
      <div
        style={{
          marginBottom: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#fff" }}>
          Recent Products
        </h2>
        <button
          onClick={() => navigate("/seller/add")}
          style={{
            padding: "8px 18px",
            borderRadius: 10,
            border: "none",
            cursor: "pointer",
            background: "linear-gradient(135deg, #7C3AED, #6D28D9)",
            color: "#fff",
            fontSize: 13,
            fontWeight: 600,
            boxShadow: "0 4px 14px rgba(124,58,237,0.4)",
          }}
        >
          + Add Product
        </button>
      </div>

      {loading ? (
        <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 14 }}>
          Loading...
        </div>
      ) : products.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "60px 20px",
            background: "#1C1C26",
            borderRadius: 16,
            border: "1px dashed rgba(124,58,237,0.3)",
          }}
        >
          <div style={{ fontSize: 40, marginBottom: 12 }}>📦</div>
          <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>
            No products yet. Add your first one!
          </div>
          <button
            onClick={() => navigate("/seller/add")}
            style={{
              marginTop: 16,
              padding: "10px 24px",
              borderRadius: 10,
              background: "#7C3AED",
              border: "none",
              color: "#fff",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Add Product
          </button>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: 16,
          }}
        >
          {products.slice(0, 6).map((p) => (
            <div
              key={p._id}
              style={{
                background: "#1C1C26",
                borderRadius: 14,
                border: "1px solid rgba(255,255,255,0.07)",
                overflow: "hidden",
                transition: "border-color 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.borderColor = "rgba(124,58,237,0.4)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)")
              }
            >
              <div
                style={{
                  height: 130,
                  background: "#0F0F14",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                }}
              >
                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <span style={{ fontSize: 36 }}>🛍️</span>
                )}
              </div>
              <div style={{ padding: "14px 16px" }}>
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#fff",
                    marginBottom: 4,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {p.name}
                </div>
                <div
                  style={{ fontSize: 18, fontWeight: 800, color: "#7C3AED" }}
                >
                  ₹{p.price?.toLocaleString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
