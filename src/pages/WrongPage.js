import { Box, Typography, Paper, Button, Fade } from "@mui/material";
import { ErrorOutline, Home } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function WrongPage() {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setFadeIn(true);
  }, []);

  return (
    <Fade in={fadeIn} timeout={800}>
      <Box
      sx={{
        color: "#2b2a2aff",
        fontFamily: "Lexend Deca, sans-serif",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Paper
        elevation={0}
        sx={{
          p: 6,
          textAlign: "center",
          maxWidth: 500,
          mx: { xs: 2, md: 4 },
          backgroundColor: "#faf9f9",
          backdropFilter: "blur(10px)",
          borderRadius: "16px",
          border: "1px solid rgba(255, 255, 255, 0.2)",
        //   background: "linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(250, 249, 249, 0.8) 100%)",
        }}
      >
        {/* Error Icon */}
        <ErrorOutline
          sx={{
            fontSize: "4rem",
            color: "#686868ff",
            mb: 3,
            opacity: 0.7,
          }}
        />

        {/* Main Title */}
        <Typography
          variant="h3"
          sx={{
            fontWeight: 600,
            mb: 2,
            color: "#2b2a2aff",
            fontSize: { xs: "2rem", md: "2.5rem" },
          }}
        >
          404
        </Typography>

        {/* Subtitle */}
        <Typography
          variant="h5"
          sx={{
            fontWeight: 500,
            mb: 2,
            color: "#444444ff",
            fontSize: { xs: "1.2rem", md: "1.5rem" },
          }}
        >
          Sayfa Bulunamadı
        </Typography>

        {/* Description */}
        <Typography
          variant="body1"
          sx={{
            mb: 4,
            color: "#686868ff",
            lineHeight: 1.6,
            fontSize: "1rem",
          }}
        >
          Aradığınız sayfa mevcut değil veya taşınmış olabilir. Lütfen URL'yi kontrol edin
          veya ana sayfaya dönün.
        </Typography>

        {/* Home Button */}
        <Button
          component={Link}
          to="/"
          variant="contained"
          startIcon={<Home />}
          sx={{
            backgroundColor: "#2b2a2aff",
            color: "#faf9f9ff",
            fontWeight: 500,
            px: 4,
            py: 1.5,
            borderRadius: "12px",
            textTransform: "none",
            fontSize: "1rem",
            boxShadow: "0 4px 12px rgba(43, 42, 42, 0.2)",
            transition: "all 0.3s ease",
            "&:hover": {
              backgroundColor: "#444444ff",
              transform: "translateY(-2px)",
              boxShadow: "0 6px 20px rgba(43, 42, 42, 0.3)",
            },
          }}
        >
          Ana Sayfaya Dön
        </Button>

        {/* Additional Help Text */}
        <Typography
          variant="caption"
          sx={{
            display: "block",
            mt: 3,
            color: "#686868ff",
            fontSize: "0.875rem",
          }}
        >
          Sorun devam ederse, lütfen site yöneticisi ile iletişime geçin.
        </Typography>
      </Paper>
    </Box>
    </Fade>
  );
}