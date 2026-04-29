import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import {
  Container,
  TextField,
  Button,
  Paper,
  Typography,
  Box,
  Divider,
} from "@mui/material";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await API.post("/auth/login", form);
      login(res.data);

      const role = res.data.user?.role;
      if (role === "admin") navigate("/admin");
      else if (role === "seller") navigate("/seller");
      else navigate("/home");
    } catch (err) {
      setError(err.response?.data?.msg || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f0f2ff 0%, #fff5f5 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Container maxWidth="xs">
        {/* Logo */}
        <Typography
          sx={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: 32,
            textAlign: "center",
            mb: 4,
            color: "#1a1a2e",
            letterSpacing: "-1px",
          }}
        >
          book<span style={{ color: "#5C6BC0" }}>it</span>
          <span
            style={{
              display: "inline-block",
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#FF6B6B",
              marginLeft: 2,
              verticalAlign: "middle",
            }}
          />
        </Typography>

        <Paper
          sx={{
            p: 4,
            borderRadius: "24px",
            boxShadow: "0 20px 60px rgba(92,107,192,0.15)",
            border: "1px solid rgba(92,107,192,0.1)",
          }}
        >
          <Typography
            sx={{ fontWeight: 800, fontSize: 22, color: "#1a1a2e", mb: 0.5 }}
          >
            Welcome back 👋
          </Typography>
          <Typography sx={{ color: "#999", fontSize: 14, mb: 3 }}>
            Sign in to your BookIt account
          </Typography>

          {error && (
            <Box
              sx={{
                background: "#fff5f5",
                border: "1px solid #FF6B6B40",
                borderRadius: "12px",
                p: 1.5,
                mb: 2,
              }}
            >
              <Typography sx={{ color: "#FF6B6B", fontSize: 13 }}>
                {error}
              </Typography>
            </Box>
          )}

          <TextField
            fullWidth
            label="Email"
            type="email"
            margin="normal"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
          />
          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
          />

          <Button
            fullWidth
            variant="contained"
            onClick={handleLogin}
            disabled={loading}
            sx={{
              mt: 3,
              py: 1.6,
              borderRadius: "12px",
              background: "#5C6BC0",
              fontWeight: 700,
              fontSize: 15,
              boxShadow: "0 6px 20px rgba(92,107,192,0.4)",
              "&:hover": { background: "#4a5ab5" },
            }}
          >
            {loading ? "Signing in..." : "Sign In"}
          </Button>

          <Divider sx={{ my: 2.5 }} />

          <Typography sx={{ textAlign: "center", fontSize: 14, color: "#999" }}>
            Don't have an account?{" "}
            <Link
              to="/register"
              style={{
                color: "#5C6BC0",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              Register
            </Link>
          </Typography>
        </Paper>

        <style>{`@import url('https://fonts.googleapis.com/css2?family=Syne:wght@800&display=swap');`}</style>
      </Container>
    </Box>
  );
}
