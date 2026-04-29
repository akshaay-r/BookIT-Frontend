import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { updateProfile } from "../../api/services";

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
};

export default function Profile() {
  const { user, login } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    try {
      const res = await updateProfile(form);
      login({ token: localStorage.getItem("token"), user: res.data });
      setMsg("Profile updated!");
    } catch (err) {
      setMsg(err.response?.data?.msg || "Update failed.");
    } finally {
      setSaving(false);
    }
  };

  const initials =
    user?.name
      ?.split(" ")
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "??";

  return (
    <div style={{ padding: "40px 40px 60px", maxWidth: 560 }}>
      <h1
        style={{
          margin: "0 0 6px",
          fontSize: 26,
          fontWeight: 800,
          color: "#fff",
          letterSpacing: -0.5,
        }}
      >
        Profile
      </h1>
      <p
        style={{
          margin: "0 0 32px",
          color: "rgba(255,255,255,0.4)",
          fontSize: 14,
        }}
      >
        Manage your seller account details.
      </p>

      {/* Avatar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 20,
          marginBottom: 36,
        }}
      >
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #7C3AED, #06B6D4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 26,
            fontWeight: 800,
            color: "#fff",
            boxShadow: "0 4px 20px rgba(124,58,237,0.4)",
          }}
        >
          {initials}
        </div>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#fff" }}>
            {user?.name}
          </div>
          <div
            style={{
              fontSize: 13,
              color: "rgba(255,255,255,0.4)",
              marginTop: 2,
            }}
          >
            {user?.email}
          </div>
          <div
            style={{
              display: "inline-block",
              marginTop: 6,
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 0.8,
              textTransform: "uppercase",
              padding: "3px 10px",
              borderRadius: 20,
              background: "rgba(124,58,237,0.2)",
              color: "#A78BFA",
            }}
          >
            {user?.role}
          </div>
        </div>
      </div>

      {msg && (
        <div
          style={{
            marginBottom: 20,
            padding: "13px 18px",
            borderRadius: 10,
            background: msg.includes("updated")
              ? "rgba(16,185,129,0.1)"
              : "rgba(239,68,68,0.1)",
            border: `1px solid ${msg.includes("updated") ? "rgba(16,185,129,0.3)" : "rgba(239,68,68,0.3)"}`,
            color: msg.includes("updated") ? "#10B981" : "#f87171",
            fontSize: 14,
          }}
        >
          {msg}
        </div>
      )}

      <form
        onSubmit={handleSave}
        style={{
          background: "#1C1C26",
          borderRadius: 18,
          border: "1px solid rgba(255,255,255,0.07)",
          padding: 32,
        }}
      >
        {[
          ["Full Name", "name", "text"],
          ["Email Address", "email", "email"],
        ].map(([label, key, type]) => (
          <div key={key} style={{ marginBottom: 20 }}>
            <label
              style={{
                display: "block",
                fontSize: 13,
                fontWeight: 600,
                color: "rgba(255,255,255,0.5)",
                marginBottom: 8,
              }}
            >
              {label}
            </label>
            <input
              type={type}
              value={form[key]}
              onChange={set(key)}
              style={inputStyle}
              onFocus={(e) => (e.target.style.borderColor = "#7C3AED")}
              onBlur={(e) =>
                (e.target.style.borderColor = "rgba(255,255,255,0.1)")
              }
            />
          </div>
        ))}

        <div
          style={{
            padding: "14px 16px",
            borderRadius: 10,
            background: "rgba(124,58,237,0.08)",
            border: "1px solid rgba(124,58,237,0.2)",
            marginBottom: 20,
          }}
        >
          <div
            style={{
              fontSize: 12,
              color: "rgba(255,255,255,0.4)",
              marginBottom: 2,
            }}
          >
            Account Role
          </div>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#A78BFA" }}>
            {user?.role}
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          style={{
            width: "100%",
            padding: "13px",
            borderRadius: 12,
            border: "none",
            background: saving
              ? "rgba(124,58,237,0.5)"
              : "linear-gradient(135deg, #7C3AED, #6D28D9)",
            color: "#fff",
            fontSize: 15,
            fontWeight: 700,
            cursor: saving ? "not-allowed" : "pointer",
            boxShadow: "0 4px 16px rgba(124,58,237,0.35)",
          }}
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}
