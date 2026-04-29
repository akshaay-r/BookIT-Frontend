import { useEffect, useState } from "react";
import { getAllProducts, deleteProduct } from "../../api/services";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getAllProducts()
      .then((r) => setProducts(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Remove this product from the platform?")) return;
    await deleteProduct(id);
    setProducts((ps) => ps.filter((p) => p._id !== id));
  };

  const filtered = products.filter(
    (p) =>
      p.name?.toLowerCase().includes(search.toLowerCase()) ||
      p.sellerId?.name?.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div style={{ padding: "40px 40px 60px" }}>
      <div
        style={{
          marginBottom: 28,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: 16,
          flexWrap: "wrap",
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              fontSize: 26,
              fontWeight: 800,
              color: "#fff",
              letterSpacing: -0.5,
            }}
          >
            All Products
          </h1>
          <p
            style={{
              margin: "6px 0 0",
              color: "rgba(255,255,255,0.4)",
              fontSize: 14,
            }}
          >
            {products.length} products across all sellers.
          </p>
        </div>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or seller..."
          style={{
            padding: "9px 14px",
            borderRadius: 10,
            width: 240,
            background: "#1C1C26",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#fff",
            fontSize: 13,
            outline: "none",
          }}
        />
      </div>

      {loading ? (
        <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 14 }}>
          Loading products...
        </div>
      ) : filtered.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "60px 20px",
            background: "#1C1C26",
            borderRadius: 16,
            border: "1px dashed rgba(239,68,68,0.2)",
          }}
        >
          <div style={{ fontSize: 36, marginBottom: 10 }}>📦</div>
          <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 14 }}>
            No products found.
          </div>
        </div>
      ) : (
        <div
          style={{
            background: "#1C1C26",
            borderRadius: 16,
            border: "1px solid rgba(255,255,255,0.07)",
            overflow: "hidden",
          }}
        >
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                {["Product", "Seller", "Price", "Action"].map((h) => (
                  <th
                    key={h}
                    style={{
                      padding: "14px 20px",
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
              {filtered.map((p, i) => (
                <tr
                  key={p._id}
                  style={{
                    borderBottom:
                      i < filtered.length - 1
                        ? "1px solid rgba(255,255,255,0.04)"
                        : "none",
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
                  {/* Product */}
                  <td style={{ padding: "14px 20px" }}>
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 12 }}
                    >
                      <div
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: 10,
                          flexShrink: 0,
                          background: "#0F0F14",
                          overflow: "hidden",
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
                          <span style={{ fontSize: 20 }}>📦</span>
                        )}
                      </div>
                      <div>
                        <div
                          style={{
                            fontSize: 14,
                            fontWeight: 600,
                            color: "#fff",
                          }}
                        >
                          {p.name}
                        </div>
                        {p.description && (
                          <div
                            style={{
                              fontSize: 12,
                              color: "rgba(255,255,255,0.35)",
                              maxWidth: 220,
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {p.description}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Seller */}
                  <td style={{ padding: "14px 20px" }}>
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 8 }}
                    >
                      <div
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: "50%",
                          background: "rgba(124,58,237,0.3)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 11,
                          fontWeight: 700,
                          color: "#A78BFA",
                        }}
                      >
                        {p.sellerId?.name?.[0]?.toUpperCase() || "?"}
                      </div>
                      <span
                        style={{
                          fontSize: 13,
                          color: "rgba(255,255,255,0.55)",
                        }}
                      >
                        {p.sellerId?.name || "Unknown"}
                      </span>
                    </div>
                  </td>

                  {/* Price */}
                  <td style={{ padding: "14px 20px" }}>
                    <span
                      style={{
                        fontSize: 15,
                        fontWeight: 800,
                        color: "#EF4444",
                      }}
                    >
                      ₹{p.price?.toLocaleString()}
                    </span>
                  </td>

                  {/* Delete */}
                  <td style={{ padding: "14px 20px" }}>
                    <button
                      onClick={() => handleDelete(p._id)}
                      style={{
                        padding: "6px 14px",
                        borderRadius: 8,
                        border: "none",
                        cursor: "pointer",
                        background: "rgba(239,68,68,0.1)",
                        color: "#f87171",
                        fontSize: 12,
                        fontWeight: 600,
                        transition: "background 0.15s",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.background =
                          "rgba(239,68,68,0.25)")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.background =
                          "rgba(239,68,68,0.1)")
                      }
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
