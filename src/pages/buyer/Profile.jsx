import DashboardLayout from "../../components/DashboardLayout";
import { buyerMenu } from "../../utlis/buyerMenu.js";
import { useAuth } from "../../context/AuthContext";
import { Typography, Box, Avatar, Chip } from "@mui/material";

export default function Profile() {
  const { user } = useAuth();

  return (
    <DashboardLayout title="My Profile" menu={buyerMenu}>
      <Typography
        variant="h5"
        sx={{
          fontWeight: 800,
          mb: 3,
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Box
          sx={{
            width: 6,
            height: 28,
            borderRadius: 1,
            background: "#FFD93D",
            display: "inline-block",
          }}
        />
        My Profile
      </Typography>

      <Box
        sx={{
          background: "white",
          borderRadius: "20px",
          p: 4,
          maxWidth: 480,
          boxShadow: "0 8px 30px rgba(92,107,192,0.12)",
          border: "1px solid rgba(92,107,192,0.1)",
        }}
      >
        <Avatar
          sx={{
            width: 72,
            height: 72,
            mb: 2,
            background: "linear-gradient(135deg, #5C6BC0, #FF6B6B)",
            fontSize: 28,
            fontWeight: 800,
            boxShadow: "0 8px 20px rgba(92,107,192,0.35)",
          }}
        >
          {user?.name?.charAt(0).toUpperCase()}
        </Avatar>

        <Typography sx={{ fontWeight: 800, fontSize: 24, color: "#1a1a2e" }}>
          {user?.name}
        </Typography>

        <Chip
          label={user?.role?.toUpperCase()}
          size="small"
          sx={{
            mt: 1,
            mb: 2,
            background: "linear-gradient(135deg, #6BCB77, #4CAF50)",
            color: "white",
            fontWeight: 700,
            fontSize: 11,
          }}
        />

        {[
          { label: "Email", value: user?.email },
          { label: "Role", value: user?.role },
          { label: "ID", value: user?._id },
        ].map(({ label, value }) => (
          <Box
            key={label}
            sx={{
              display: "flex",
              gap: 2,
              alignItems: "center",
              p: 1.5,
              borderRadius: "12px",
              background: "#f8f9ff",
              mt: 1,
            }}
          >
            <Typography
              sx={{
                fontSize: 12,
                fontWeight: 700,
                color: "#5C6BC0",
                textTransform: "uppercase",
                letterSpacing: 0.5,
                minWidth: 50,
              }}
            >
              {label}
            </Typography>
            <Typography sx={{ fontSize: 15, color: "#333" }}>
              {value}
            </Typography>
          </Box>
        ))}
      </Box>
    </DashboardLayout>
  );
}
