import { useState } from "react";
import API from "../../api/axios";
import {
  TextField,
  Button,
  Container,
  Paper,
  Typography,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "buyer",
  });

  const navigate = useNavigate();

  const handleSubmit = async () => {
    await API.post("/auth/register", form);
    alert("Registered");
    navigate("/login");
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5">Register</Typography>

        <TextField
          fullWidth
          label="Name"
          sx={{ mt: 2 }}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <TextField
          fullWidth
          label="Email"
          sx={{ mt: 2 }}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <TextField
          fullWidth
          label="Password"
          type="password"
          sx={{ mt: 2 }}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        {/* ADD THIS */}
        <FormControl fullWidth sx={{ mt: 2 }}>
          <InputLabel>I want to</InputLabel>
          <Select
            value={form.role}
            label="I want to"
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <MenuItem value="buyer">Shop as a Buyer</MenuItem>
            <MenuItem value="seller">Sell as a Seller</MenuItem>
          </Select>
        </FormControl>

        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 2 }}
          onClick={handleSubmit}
        >
          Register
        </Button>
      </Paper>
    </Container>
  );
}
