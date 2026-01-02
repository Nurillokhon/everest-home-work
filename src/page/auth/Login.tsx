/** @format */

import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
  InputAdornment,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import React from "react";

interface LoginForm {
  username: string;
  password: string;
}

const Login = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [form, setForm] = React.useState<LoginForm>({
    username: "",
    password: "",
  });

  const handlechange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.currentTarget;
    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: isMobile ? 2 : 0,

        background: "linear-gradient(135deg, #020617, #020617)",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: -160,
          left: -160,
          width: 520,
          height: 520,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(99,102,241,0.6), transparent 70%)",
          filter: "blur(140px)",
        }}
      />

      <Box
        sx={{
          position: "absolute",
          bottom: -160,
          right: -160,
          width: 520,
          height: 520,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(34,197,94,0.6), transparent 70%)",
          filter: "blur(140px)",
        }}
      />
      <Container maxWidth="sm" sx={{ position: "relative", zIndex: 1 }}>
        <Paper
          elevation={0}
          sx={{
            p: isMobile ? 3 : 4,
            borderRadius: 3,
            backgroundColor: "rgba(255,255,255,0.08)",
            backdropFilter: "blur(18px)",
            border: "1px solid rgba(255,255,255,0.12)",
            boxShadow:
              "0 30px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.1)",
          }}
        >
          <Typography
            variant={isMobile ? "h5" : "h4"}
            fontWeight={600}
            textAlign="center"
            mb={1}
            sx={{ color: "#fff" }}
          >
            Log in
          </Typography>
          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              placeholder="Username"
              fullWidth
              name="username"
              label="Username"
              margin="normal"
              type="text"
              required
              size={isMobile ? "small" : "medium"}
              onChange={handlechange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
              sx={{
                input: { color: "#fff" },
                label: { color: "rgba(255,255,255,0.7)" },
                "& .MuiOutlinedInput-root": {
                  backgroundColor: "rgba(255,255,255,0.06)",
                },
              }}
            />
            <TextField
              placeholder="Password"
              fullWidth
              name="password"
              label="Parol"
              margin="normal"
              type="password"
              required
              onChange={handlechange}
              size={isMobile ? "small" : "medium"}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
              sx={{
                input: { color: "#fff" },
                label: { color: "rgba(255,255,255,0.7)" },
                "& .MuiOutlinedInput-root": {
                  backgroundColor: "rgba(255,255,255,0.06)",
                },
              }}
            />
            <Button
              type="submit"
              fullWidth
              size="large"
              variant="contained"
              sx={{
                mt: 3,
                height: isMobile ? 44 : 48,
                fontWeight: 600,
                bgcolor: "palette.background.default",
                "&:hover": { bgcolor: "palette.background.default" },
              }}
            >
              Log in
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default Login;
