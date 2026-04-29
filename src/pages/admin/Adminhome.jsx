import { useEffect, useState } from "react";
import { getAllUsers, getAllProducts } from "../../api/services";

const StatCard = ({ label, value, sub, accent, icon }) => (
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
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
      }}
    >
      <div>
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
            style={{
              fontSize: 12,
              color: "rgba(255,255,255,0.3)",
              marginTop: 6,
            }}
          >
            {sub}
          </div>
        )}
      </div>
      <div style={{ fontSize: 28, opacity: 0.6 }}>{icon}</div>
    </div>
  </div>
);

const roleColor = { admin: "#EF4444", seller: "#7C3AED", buyer: "#06B6D4" };
const roleBg = {
  admin: "rgba(239,68,68,0.15)",
  seller: "rgba(124,58,237,0.15)",
  buyer: "rgba(6,182,212,0.15)",
};

export default function AdminHome() {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getAllUsers(), getAllProducts()])
      .then(([u, p]) => {
        setUsers(u.data);
        setProducts(p.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const sellers = users.filter((u) => u.role === "seller").length;
  const buyers = users.filter((u) => u.role === "buyer").length;
  const totalValue = products.reduce((s, p) => s + (p.price || 0), 0);

  return (
    <div style={{ padding: "40px 40px 60px" }}>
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
          Platform Overview
        </h1>
        <p
          style={{
            margin: "6px 0 0",
            color: "rgba(255,255,255,0.4)",
            fontSize: 14,
          }}
        >
          Real-time view of the entire marketplace.
        </p>
      </div>

      {/* Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 16,
          marginBottom: 40,
        }}
      >
        <StatCard
          label="Total Users"
          value={loading ? "—" : users.length}
          sub="All roles"
          accent="#EF4444"
          icon="👥"
        />
        <StatCard
          label="Sellers"
          value={loading ? "—" : sellers}
          sub="Active sellers"
          accent="#7C3AED"
          icon="🏪"
        />
        <StatCard
          label="Buyers"
          value={loading ? "—" : buyers}
          sub="Registered"
          accent="#06B6D4"
          icon="🛒"
        />
        <StatCard
          label="Total Products"
          value={loading ? "—" : products.length}
          sub="Listed items"
          accent="#F59E0B"
          icon="📦"
        />
        <StatCard
          label="Catalogue Value"
          value={loading ? "—" : `₹${totalValue.toLocaleString()}`}
          sub="Combined price"
          accent="#10B981"
          icon="💰"
        />
      </div>

      {/* Recent Users */}
      <div style={{ marginBottom: 32 }}>
        <h2
          style={{
            margin: "0 0 16px",
            fontSize: 17,
            fontWeight: 700,
            color: "#fff",
          }}
        >
          Recent Users
        </h2>
        <div
          style={{
            background: "#1C1C26",
            borderRadius: 16,
            border: "1px solid rgba(255,255,255,0.07)",
            overflow: "hidden",
          }}
        >
          {loading ? (
            <div
              style={{
                padding: 24,
                color: "rgba(255,255,255,0.3)",
                fontSize: 14,
              }}
            >
              Loading...
            </div>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
                >
                  {["Name", "Email", "Role"].map((h) => (
                    <th
                      key={h}
                      style={{
                        padding: "12px 20px",
                        textAlign: "left",
                        fontSize: 12,
                        fontWeight: 600,
                        color: "rgba(255,255,255,0.35)",
                        letterSpacing: 0.8,
                        textTransform: "uppercase",
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.slice(0, 8).map((u, i) => (
                  <tr
                    key={u._id}
                    style={{
                      borderBottom:
                        i < 7 ? "1px solid rgba(255,255,255,0.04)" : "none",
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
                    <td
                      style={{
                        padding: "13px 20px",
                        fontSize: 14,
                        fontWeight: 600,
                        color: "#fff",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                        }}
                      >
                        <div
                          style={{
                            width: 32,
                            height: 32,
                            borderRadius: "50%",
                            background: `linear-gradient(135deg, ${roleColor[u.role] || "#888"}, ${roleColor[u.role] || "#888"}88)`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 12,
                            fontWeight: 700,
                            color: "#fff",
                            flexShrink: 0,
                          }}
                        >
                          {u.name?.[0]?.toUpperCase() || "?"}
                        </div>
                        {u.name}
                      </div>
                    </td>
                    <td
                      style={{
                        padding: "13px 20px",
                        fontSize: 13,
                        color: "rgba(255,255,255,0.45)",
                      }}
                    >
                      {u.email}
                    </td>
                    <td style={{ padding: "13px 20px" }}>
                      <span
                        style={{
                          padding: "3px 10px",
                          borderRadius: 20,
                          fontSize: 11,
                          fontWeight: 700,
                          textTransform: "uppercase",
                          letterSpacing: 0.6,
                          background: roleBg[u.role] || "rgba(255,255,255,0.1)",
                          color: roleColor[u.role] || "#fff",
                        }}
                      >
                        {u.role}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Recent Products */}
      <div>
        <h2
          style={{
            margin: "0 0 16px",
            fontSize: 17,
            fontWeight: 700,
            color: "#fff",
          }}
        >
          Recent Products
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: 14,
          }}
        >
          {loading ? (
            <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 14 }}>
              Loading...
            </div>
          ) : (
            products.slice(0, 6).map((p) => (
              <div
                key={p._id}
                style={{
                  background: "#1C1C26",
                  borderRadius: 14,
                  border: "1px solid rgba(255,255,255,0.07)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: 110,
                    background: "#0F0F14",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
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
                    <span style={{ fontSize: 32 }}>📦</span>
                  )}
                </div>
                <div style={{ padding: "12px 14px" }}>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "#fff",
                      marginBottom: 2,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {p.name}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "rgba(255,255,255,0.35)",
                      marginBottom: 6,
                    }}
                  >
                    by {p.sellerId?.name || "Unknown Seller"}
                  </div>
                  <div
                    style={{ fontSize: 16, fontWeight: 800, color: "#EF4444" }}
                  >
                    ₹{p.price?.toLocaleString()}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
