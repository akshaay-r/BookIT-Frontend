import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getMyProducts,
  deleteProduct,
  updateProduct,
} from "../../api/services";

const inputStyle = {
  width: "100%",
  padding: "8px 12px",
  borderRadius: 8,
  background: "#0F0F14",
  border: "1px solid rgba(255,255,255,0.1)",
  color: "#fff",
  fontSize: 13,
  outline: "none",
  boxSizing: "border-box",
};

function EditModal({ product, onClose, onSaved }) {
  const [form, setForm] = useState({
    name: product.name,
    price: product.price,
    description: product.description || "",
    image: product.image || "",
  });
  const [loading, setLoading] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSave = async () => {
    setLoading(true);
    try {
      const res = await updateProduct(product._id, {
        ...form,
        price: Number(form.price),
      });
      onSaved(res.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.7)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#1C1C26",
          borderRadius: 18,
          padding: 32,
          width: 480,
          border: "1px solid rgba(255,255,255,0.1)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3
          style={{
            margin: "0 0 20px",
            fontSize: 18,
            fontWeight: 700,
            color: "#fff",
          }}
        >
          Edit Product
        </h3>

        {[
          ["Product Name", "name", "text"],
          ["Price (₹)", "price", "number"],
          ["Image URL", "image", "text"],
        ].map(([label, key, type]) => (
          <div key={key} style={{ marginBottom: 14 }}>
            <label
              style={{
                fontSize: 12,
                color: "rgba(255,255,255,0.5)",
                display: "block",
                marginBottom: 6,
              }}
            >
              {label}
            </label>
            <input
              type={type}
              value={form[key]}
              onChange={set(key)}
              style={inputStyle}
            />
          </div>
        ))}

        <div style={{ marginBottom: 20 }}>
          <label
            style={{
              fontSize: 12,
              color: "rgba(255,255,255,0.5)",
              display: "block",
              marginBottom: 6,
            }}
          >
            Description
          </label>
          <textarea
            value={form.description}
            onChange={set("description")}
            rows={3}
            style={{ ...inputStyle, resize: "vertical" }}
          />
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={onClose}
            style={{
              flex: 1,
              padding: "10px",
              borderRadius: 10,
              border: "1px solid rgba(255,255,255,0.1)",
              background: "transparent",
              color: "rgba(255,255,255,0.5)",
              cursor: "pointer",
              fontSize: 13,
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={loading}
            style={{
              flex: 1,
              padding: "10px",
              borderRadius: 10,
              border: "none",
              background: "linear-gradient(135deg, #7C3AED, #6D28D9)",
              color: "#fff",
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function MyProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    getMyProducts()
      .then((r) => setProducts(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this product?")) return;
    await deleteProduct(id);
    setProducts((ps) => ps.filter((p) => p._id !== id));
  };

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div style={{ padding: "40px 40px 60px" }}>
      {editing && (
        <EditModal
          product={editing}
          onClose={() => setEditing(null)}
          onSaved={(updated) => {
            setProducts((ps) =>
              ps.map((p) => (p._id === updated._id ? updated : p)),
            );
            setEditing(null);
          }}
        />
      )}

      <div
        style={{
          marginBottom: 28,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 16,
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
            My Products
          </h1>
          <p
            style={{
              margin: "6px 0 0",
              color: "rgba(255,255,255,0.4)",
              fontSize: 14,
            }}
          >
            {products.length} product{products.length !== 1 ? "s" : ""} in your
            catalogue
          </p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            style={{ ...inputStyle, width: 220, padding: "9px 14px" }}
          />
          <button
            onClick={() => navigate("/seller/add")}
            style={{
              padding: "9px 20px",
              borderRadius: 10,
              border: "none",
              background: "linear-gradient(135deg, #7C3AED, #6D28D9)",
              color: "#fff",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            + Add New
          </button>
        </div>
      </div>

      {loading ? (
        <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 14 }}>
          Loading...
        </div>
      ) : filtered.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "60px 20px",
            background: "#1C1C26",
            borderRadius: 16,
            border: "1px dashed rgba(124,58,237,0.25)",
          }}
        >
          <div style={{ fontSize: 36, marginBottom: 10 }}>📦</div>
          <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 14 }}>
            {search
              ? "No products match your search."
              : "You haven't added any products yet."}
          </div>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: 18,
          }}
        >
          {filtered.map((p) => (
            <div
              key={p._id}
              style={{
                background: "#1C1C26",
                borderRadius: 16,
                border: "1px solid rgba(255,255,255,0.07)",
                overflow: "hidden",
                transition: "border-color 0.2s, transform 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(124,58,237,0.35)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                e.currentTarget.style.transform = "none";
              }}
            >
              <div
                style={{
                  height: 160,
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
                  <span style={{ fontSize: 44 }}>🛍️</span>
                )}
              </div>
              <div style={{ padding: "16px 18px" }}>
                <div
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    color: "#fff",
                    marginBottom: 4,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {p.name}
                </div>
                {p.description && (
                  <div
                    style={{
                      fontSize: 12,
                      color: "rgba(255,255,255,0.35)",
                      marginBottom: 10,
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {p.description}
                  </div>
                )}
                <div
                  style={{
                    fontSize: 20,
                    fontWeight: 800,
                    color: "#7C3AED",
                    marginBottom: 14,
                  }}
                >
                  ₹{p.price?.toLocaleString()}
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    onClick={() => setEditing(p)}
                    style={{
                      flex: 1,
                      padding: "8px",
                      borderRadius: 8,
                      cursor: "pointer",
                      background: "rgba(124,58,237,0.15)",
                      border: "1px solid rgba(124,58,237,0.3)",
                      color: "#A78BFA",
                      fontSize: 12,
                      fontWeight: 600,
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p._id)}
                    style={{
                      flex: 1,
                      padding: "8px",
                      borderRadius: 8,
                      cursor: "pointer",
                      background: "rgba(239,68,68,0.1)",
                      border: "1px solid rgba(239,68,68,0.25)",
                      color: "#f87171",
                      fontSize: 12,
                      fontWeight: 600,
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
