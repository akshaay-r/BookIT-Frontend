import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createProduct } from "../../api/services";

const Field = ({ label, children }) => (
  <div style={{ marginBottom: 20 }}>
    <label
      style={{
        display: "block",
        fontSize: 13,
        fontWeight: 600,
        color: "rgba(255,255,255,0.6)",
        marginBottom: 8,
      }}
    >
      {label}
    </label>
    {children}
  </div>
);

const inputStyle = {
  width: "100%",
  padding: "11px 14px",
  borderRadius: 10,
  background: "#0F0F14",
  border: "1px solid rgba(255,255,255,0.1)",
  color: "#fff",
  fontSize: 14,
  outline: "none",
  boxSizing: "border-box",
  transition: "border-color 0.2s",
};

export default function AddProduct() {
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    if (!form.name || !form.price)
      return setError("Name and price are required.");
    setLoading(true);
    try {
      await createProduct({ ...form, price: Number(form.price) });
      setSuccess(true);
      setForm({ name: "", price: "", description: "", image: "" });
      setTimeout(() => navigate("/seller/products"), 1200);
    } catch (err) {
      setError(err.response?.data?.msg || "Failed to create product.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px 40px 60px", maxWidth: 640 }}>
      <div style={{ marginBottom: 32 }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            background: "none",
            border: "none",
            color: "rgba(255,255,255,0.4)",
            cursor: "pointer",
            fontSize: 13,
            padding: 0,
            marginBottom: 16,
          }}
        >
          ← Back
        </button>
        <h1
          style={{
            margin: 0,
            fontSize: 26,
            fontWeight: 800,
            color: "#fff",
            letterSpacing: -0.5,
          }}
        >
          Add New Product
        </h1>
        <p
          style={{
            margin: "6px 0 0",
            color: "rgba(255,255,255,0.4)",
            fontSize: 14,
          }}
        >
          Fill in the details to list a new product.
        </p>
      </div>

      {success && (
        <div
          style={{
            marginBottom: 20,
            padding: "14px 18px",
            borderRadius: 12,
            background: "rgba(16,185,129,0.12)",
            border: "1px solid rgba(16,185,129,0.3)",
            color: "#10B981",
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          ✅ Product created! Redirecting...
        </div>
      )}
      {error && (
        <div
          style={{
            marginBottom: 20,
            padding: "14px 18px",
            borderRadius: 12,
            background: "rgba(239,68,68,0.1)",
            border: "1px solid rgba(239,68,68,0.3)",
            color: "#f87171",
            fontSize: 14,
          }}
        >
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        style={{
          background: "#1C1C26",
          borderRadius: 18,
          border: "1px solid rgba(255,255,255,0.07)",
          padding: "32px",
        }}
      >
        <Field label="Product Name *">
          <input
            value={form.name}
            onChange={set("name")}
            placeholder="e.g. Wireless Earbuds Pro"
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = "#7C3AED")}
            onBlur={(e) =>
              (e.target.style.borderColor = "rgba(255,255,255,0.1)")
            }
          />
        </Field>

        <Field label="Price (₹) *">
          <input
            type="number"
            value={form.price}
            onChange={set("price")}
            placeholder="e.g. 1299"
            min="0"
            step="0.01"
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = "#7C3AED")}
            onBlur={(e) =>
              (e.target.style.borderColor = "rgba(255,255,255,0.1)")
            }
          />
        </Field>

        <Field label="Description">
          <textarea
            value={form.description}
            onChange={set("description")}
            placeholder="Describe your product..."
            rows={4}
            style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }}
            onFocus={(e) => (e.target.style.borderColor = "#7C3AED")}
            onBlur={(e) =>
              (e.target.style.borderColor = "rgba(255,255,255,0.1)")
            }
          />
        </Field>

        <Field label="Image URL">
          <input
            value={form.image}
            onChange={set("image")}
            placeholder="https://example.com/image.jpg"
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = "#7C3AED")}
            onBlur={(e) =>
              (e.target.style.borderColor = "rgba(255,255,255,0.1)")
            }
          />
          {form.image && (
            <div
              style={{
                marginTop: 12,
                borderRadius: 10,
                overflow: "hidden",
                height: 140,
                background: "#0F0F14",
              }}
            >
              <img
                src={form.image}
                alt="preview"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                onError={(e) => (e.target.style.display = "none")}
              />
            </div>
          )}
        </Field>

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "13px",
            borderRadius: 12,
            border: "none",
            background: loading
              ? "rgba(124,58,237,0.5)"
              : "linear-gradient(135deg, #7C3AED, #6D28D9)",
            color: "#fff",
            fontSize: 15,
            fontWeight: 700,
            cursor: loading ? "not-allowed" : "pointer",
            boxShadow: "0 4px 16px rgba(124,58,237,0.4)",
            marginTop: 8,
            transition: "opacity 0.2s",
          }}
        >
          {loading ? "Creating..." : "Create Product"}
        </button>
      </form>
    </div>
  );
}
