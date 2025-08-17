import { Box, Typography, Stack, Divider, Paper } from "@mui/material";
import { useState, useEffect } from "react";
import CodeIcon from "@mui/icons-material/Code";
import AssistantPhotoIcon from "@mui/icons-material/AssistantPhoto";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

export default function HtmlNedir() {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setFadeIn(true);
  }, []);

  return (
    <Box
      sx={{
        color: "#2b2a2aff",
        fontFamily: "Lexend Deca, sans-serif",
        minHeight: "100vh",
        opacity: fadeIn ? 1 : 0,
        transform: fadeIn,
        transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
      }}
    >
      {/* Hero Section */}
      <Box sx={{ p: 2, pb: 4 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            ml: { xs: 2, md: 35 },
            mt: { xs: 6, md: 6 },
          }}
        >
          <AssistantPhotoIcon
            sx={{
              fontSize: "2.2rem",
              color: "#686868ff",
              mr: 2,
              opacity: 0.8,
            }}
          />
          <Typography
            variant="h4"
            sx={{
              fontWeight: "bold",
              letterSpacing: "0.1rem",
              fontSize: { xs: "1.6rem", md: "1.9rem" },
              textAlign: "left",
            }}
          >
            HTML Nedir?
          </Typography>
        </Box>

        <Box
          sx={{
            ml: { xs: 2, md: 8 },
            mt: 1,
            width: 180,
            height: 4,
            borderRadius: 2,
            background: "linear-gradient(90deg, #686868ff, #585858ff)",
            opacity: 0.9,
          }}
        />

        <Typography
          variant="h6"
          sx={{
            fontWeight: 500,
            fontSize: { xs: "0.95rem", md: "1.05rem" },
            textAlign: "left",
            ml: { xs: 2, md: 8 },
            mt: 3,
            color: "#4b4c50",
            maxWidth: 900,
            lineHeight: 1.7,
          }}
        >
          HTML (HyperText Markup Language), web sayfalarının iskeletini kuran
          işaretleme dilidir. Tarayıcıya sayfanın hangi bölümlerden oluştuğunu
          ve bu bölümlerin nasıl anlamlandırılması gerektiğini söyler.
        </Typography>

        {/* Key Points as Cards */}
        <Stack
          spacing={2}
          sx={{
            ml: { xs: 2, md: 8 },
            mt: 4,
            maxWidth: 900,
          }}
        >
          {[
            {
              icon: <CodeIcon sx={{ color: "#686868" }} />,
              text: "Yapı tanımlar: başlıklar, paragraflar, listeler, görseller, bağlantılar.",
            },
            {
              icon: <CheckCircleOutlineIcon sx={{ color: "#686868" }} />,
              text: "Anlam (semantik) katar: header, nav, main, footer gibi etiketler.",
            },
            {
              icon: <AssistantPhotoIcon sx={{ color: "#686868" }} />,
              text: "CSS ve JavaScript ile birlikte çalışır: görünümü ve davranışı şekillendirir.",
            },
          ].map((item, idx) => (
            <Paper
              key={idx}
              elevation={0}
              sx={{
                p: 2.5,
                backgroundColor: "#f8f8f8",
                borderRadius: 2,
                border: "1px solid rgba(107, 108, 112, 0.08)",
                display: "flex",
                alignItems: "flex-start",
                gap: 2,
                transition: "all 0.2s ease",
                "&:hover": {
                  backgroundColor: "#f5f5f5",
                  transform: "translateY(-1px)",
                  boxShadow: "0 4px 12px rgba(107, 108, 112, 0.1)",
                },
              }}
            >
              {item.icon}
              <Typography
                variant="body2"
                sx={{
                  color: "#4b4c50",
                  lineHeight: 1.6,
                  fontSize: "0.95rem",
                }}
              >
                {item.text}
              </Typography>
            </Paper>
          ))}
        </Stack>

        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            fontSize: { xs: "1rem", md: "1.1rem" },
            textAlign: "left",
            ml: { xs: 2, md: 8 },
            mt: 4,
            display: "flex",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <CodeIcon sx={{ fontSize: "1.4rem", color: "#686868ff" }} />
          Basit bir örnek
        </Typography>

        <Paper
          elevation={0}
          sx={{
            ml: { xs: 2, md: 8 },
            mt: 1.5,
            p: 0,
            borderRadius: 3,
            backgroundColor: "#f8f9fa",
            border: "1px solid rgba(107, 108, 112, 0.1)",
            overflow: "hidden",
            maxWidth: 900,
          }}
        >
          {/* Code header */}
          <Box
            sx={{
              px: 3,
              py: 1.5,
              backgroundColor: "#eeeff1",
              borderBottom: "1px solid rgba(107, 108, 112, 0.08)",
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Box
              sx={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: "#ff5f57",
              }}
            />
            <Box
              sx={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: "#ffbd2e",
              }}
            />
            <Box
              sx={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: "#28ca42",
              }}
            />
            <Typography
              variant="caption"
              sx={{
                ml: 2,
                color: "#6b6c70",
                fontWeight: 500,
                fontFamily:
                  'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
              }}
            >
              index.html
            </Typography>
          </Box>

          {/* Code content */}
          <Box
            component="pre"
            sx={{
              m: 0,
              p: 3,
              backgroundColor: "#f8f9fa",
              color: "#2b2a2a",
              overflow: "auto",
              fontFamily:
                'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
              fontSize: "0.88rem",
              lineHeight: 1.7,
              whiteSpace: "pre-wrap",
              textAlign: "left",
            }}
          >
            {`<!DOCTYPE html>
<html lang="tr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Merhaba HTML</title>
  </head>
  <body>
    <h1>HTML Nedir?</h1>
    <p>Web sayfalarının temel yapı taşlarını tanımlar.</p>
    <a href="#">Bir bağlantı örneği</a>
  </body>
</html>`}
          </Box>
        </Paper>

        <Divider sx={{ my: 3, borderColor: "rgba(0,0,0,0.08)" }} />

        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            fontSize: { xs: "1rem", md: "1.1rem" },
            textAlign: "left",
            ml: { xs: 2, md: 8 },
            mt: 2,
          }}
        >
          Nereden devam etmeli?
        </Typography>
        <Typography
          variant="body2"
          sx={{
            ml: { xs: 2, md: 8 },
            mt: 1,
            color: "#4b4c50",
            maxWidth: 900,
          }}
        >
          Sıradaki konu: “Temel Yapı (doctype, html, head, body)”. HTML
          belgesinin temel parçalarını adım adım inceleyeceğiz.
        </Typography>
      </Box>
    </Box>
  );
}
