import { useEffect, useState } from "react";
import { getAllUsers, deleteUser, updateUserRole } from "../../api/services";

const roleColor = { admin: "#EF4444", seller: "#7C3AED", buyer: "#06B6D4" };
const roleBg = {
  admin: "rgba(239,68,68,0.15)",
  seller: "rgba(124,58,237,0.15)",
  buyer: "rgba(6,182,212,0.15)",
};

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  useEffect(() => {
    getAllUsers()
      .then((r) => setUsers(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this user permanently?")) return;
    await deleteUser(id);
    setUsers((us) => us.filter((u) => u._id !== id));
  };

  const handleRoleChange = async (id, role) => {
    await updateUserRole(id, role);
    setUsers((us) => us.map((u) => (u._id === id ? { ...u, role } : u)));
  };

  const filtered = users.filter((u) => {
    const matchSearch =
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === "all" || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  return (
    <div style={{ padding: "40px 40px 60px" }}>
      <div style={{ marginBottom: 28 }}>
        <h1
          style={{
            margin: 0,
            fontSize: 26,
            fontWeight: 800,
            color: "#fff",
            letterSpacing: -0.5,
          }}
        >
          User Management
        </h1>
        <p
          style={{
            margin: "6px 0 0",
            color: "rgba(255,255,255,0.4)",
            fontSize: 14,
          }}
        >
          {users.length} registered users across all roles.
        </p>
      </div>

      {/* Filters */}
      <div
        style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}
      >
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name or email..."
          style={{
            padding: "9px 14px",
            borderRadius: 10,
            flex: 1,
            minWidth: 200,
            background: "#1C1C26",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#fff",
            fontSize: 13,
            outline: "none",
          }}
        />
        {["all", "admin", "seller", "buyer"].map((r) => (
          <button
            key={r}
            onClick={() => setRoleFilter(r)}
            style={{
              padding: "9px 16px",
              borderRadius: 10,
              cursor: "pointer",
              border: `1px solid ${roleFilter === r ? roleColor[r] || "#fff" : "rgba(255,255,255,0.1)"}`,
              background:
                roleFilter === r
                  ? roleBg[r] || "rgba(255,255,255,0.08)"
                  : "transparent",
              color:
                roleFilter === r
                  ? roleColor[r] || "#fff"
                  : "rgba(255,255,255,0.4)",
              fontSize: 13,
              fontWeight: 600,
              textTransform: "capitalize",
            }}
          >
            {r}
          </button>
        ))}
      </div>

      {/* Summary badges */}
      <div
        style={{ display: "flex", gap: 10, marginBottom: 24, flexWrap: "wrap" }}
      >
        {Object.entries(
          users.reduce((acc, u) => {
            acc[u.role] = (acc[u.role] || 0) + 1;
            return acc;
          }, {}),
        ).map(([role, count]) => (
          <div
            key={role}
            style={{
              padding: "5px 14px",
              borderRadius: 20,
              background: roleBg[role] || "rgba(255,255,255,0.08)",
              color: roleColor[role] || "#fff",
              fontSize: 12,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 0.6,
            }}
          >
            {count} {role}
            {count !== 1 ? "s" : ""}
          </div>
        ))}
      </div>

      {loading ? (
        <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 14 }}>
          Loading users...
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
          <div style={{ fontSize: 36, marginBottom: 10 }}>👥</div>
          <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 14 }}>
            No users match your filters.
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
                {["User", "Email", "Role", "Actions"].map((h) => (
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
              {filtered.map((u, i) => (
                <tr
                  key={u._id}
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
                  {/* Avatar + Name */}
                  <td style={{ padding: "14px 20px" }}>
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 12 }}
                    >
                      <div
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: "50%",
                          flexShrink: 0,
                          background: `linear-gradient(135deg, ${roleColor[u.role] || "#888"}, ${roleColor[u.role] || "#888"}66)`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 14,
                          fontWeight: 700,
                          color: "#fff",
                        }}
                      >
                        {u.name?.[0]?.toUpperCase() || "?"}
                      </div>
                      <span
                        style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}
                      >
                        {u.name}
                      </span>
                    </div>
                  </td>

                  {/* Email */}
                  <td
                    style={{
                      padding: "14px 20px",
                      fontSize: 13,
                      color: "rgba(255,255,255,0.45)",
                    }}
                  >
                    {u.email}
                  </td>

                  {/* Role selector */}
                  <td style={{ padding: "14px 20px" }}>
                    <select
                      value={u.role}
                      onChange={(e) => handleRoleChange(u._id, e.target.value)}
                      style={{
                        padding: "5px 10px",
                        borderRadius: 8,
                        background: roleBg[u.role] || "rgba(255,255,255,0.08)",
                        border: `1px solid ${roleColor[u.role] || "rgba(255,255,255,0.15)"}`,
                        color: roleColor[u.role] || "#fff",
                        fontSize: 12,
                        fontWeight: 700,
                        cursor: "pointer",
                        textTransform: "uppercase",
                        letterSpacing: 0.6,
                        outline: "none",
                      }}
                    >
                      <option value="buyer">Buyer</option>
                      <option value="seller">Seller</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>

                  {/* Actions */}
                  <td style={{ padding: "14px 20px" }}>
                    <button
                      onClick={() => handleDelete(u._id)}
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
                      Delete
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
