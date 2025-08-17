import { Box, Typography, Stack, Divider, Paper, Fade } from "@mui/material";
import CodeIcon from "@mui/icons-material/Code";
import AssistantPhotoIcon from "@mui/icons-material/AssistantPhoto";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import ArticleIcon from "@mui/icons-material/Article";
import { useState, useEffect } from "react";

export default function TemelYapi() {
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
      }}
    >
      {/* Hero Section */}
      <Box sx={{ p: 2, pb: 4 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            ml: { xs: 2, md: 4 },
            mt: { xs: 6, md: 6 },
          }}
        >
          <ArticleIcon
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
            Temel Yapı (doctype, html, head, body)
          </Typography>
        </Box>

        <Box
          sx={{
            ml: { xs: 2, md: 4 },
            mt: 1,
            width: 280,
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
            ml: { xs: 2, md: 4 },
            mt: 3,
            color: "#4b4c50",
            maxWidth: 900,
            lineHeight: 1.7,
          }}
        >
          Her HTML belgesi belirli bir yapıya sahiptir. Bu yapı, tarayıcının
          belgeyi doğru şekilde yorumlaması ve görüntülemesi için kritik öneme
          sahiptir. HTML'in temel iskeletini oluşturan dört ana bileşeni
          inceleyelim.
        </Typography>

        {/* Key Components as Cards */}
        <Stack
          spacing={2}
          sx={{
            ml: { xs: 2, md: 4 },
            mt: 4,
            maxWidth: 900,
          }}
        >
          {[
            {
              icon: <CodeIcon sx={{ color: "#686868" }} />,
              title: "DOCTYPE",
              text: "Belgenin HTML5 standardında yazıldığını tarayıcıya bildirir.",
            },
            {
              icon: <AssistantPhotoIcon sx={{ color: "#686868" }} />,
              title: "<html>",
              text: "Tüm HTML içeriğini saran ana kapsayıcı etiket.",
            },
            {
              icon: <ArticleIcon sx={{ color: "#686868" }} />,
              title: "<head>",
              text: "Sayfa hakkında meta bilgiler, CSS, JavaScript linklerini içerir.",
            },
            {
              icon: <CheckCircleOutlineIcon sx={{ color: "#686868" }} />,
              title: "<body>",
              text: "Kullanıcının göreceği tüm görsel içeriği barındırır.",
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
              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{
                    color: "#2b2a2a",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    mb: 0.5,
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {item.title}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: "#4b4c50",
                    lineHeight: 1.6,
                    fontSize: "0.9rem",
                  }}
                >
                  {item.text}
                </Typography>
              </Box>
            </Paper>
          ))}
        </Stack>

        <Divider
          sx={{
            my: 5,
            borderColor: "rgba(0,0,0,0.06)",
            mx: { xs: 2, md: 4 },
            maxWidth: 900,
          }}
        />

        {/* Code Example Section */}
        <Box sx={{ ml: { xs: 2, md: 4 }, maxWidth: 900 }}>
          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <CodeIcon
              sx={{ fontSize: "1.4rem", color: "#686868ff", mr: 1.5 }}
            />
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                fontSize: { xs: "1rem", md: "1.1rem" },
                textAlign: "left",
              }}
            >
              Temel HTML yapısı
            </Typography>
          </Box>

          <Paper
            elevation={0}
            sx={{
              mt: 1.5,
              p: 0,
              borderRadius: 3,
              backgroundColor: "#f8f9fa",
              border: "1px solid rgba(107, 108, 112, 0.1)",
              overflow: "hidden",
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
                temel-yapi.html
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
    <title>Sayfa Başlığı</title>
    <!-- Meta bilgiler ve harici dosya linkleri -->
    <meta name="description" content="Sayfa açıklaması" />
    <link rel="stylesheet" href="style.css" />
  </head>
  
  <body>
    <!-- Görünür içerik buraya gelir -->
    <h1>Ana Başlık</h1>
    <p>Bu paragraf kullanıcı tarafından görülebilir.</p>
    
    <script src="script.js"></script>
  </body>
</html>`}
            </Box>
          </Paper>
        </Box>

        <Divider
          sx={{
            my: 5,
            borderColor: "rgba(0,0,0,0.06)",
            mx: { xs: 2, md: 4 },
            maxWidth: 900,
          }}
        />

        {/* Detailed Explanations */}
        <Box sx={{ ml: { xs: 2, md: 4 }, maxWidth: 900 }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              fontSize: { xs: "1rem", md: "1.1rem" },
              textAlign: "left",
              mb: 3,
            }}
          >
            Her bileşenin rolü
          </Typography>

          <Stack
            spacing={3}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
            }}
          >
            <Paper
              elevation={0}
              sx={{
                p: 3,
                backgroundColor: "#f8f9fa",
                borderRadius: 2,
                border: "1px solid rgba(107, 108, 112, 0.08)",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
              }}
            >
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: 600, color: "#2b2a2a", mb: 1 }}
              >
                1. DOCTYPE Declaration
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "#4b4c50", lineHeight: 1.6 }}
              >
                <code
                  style={{
                    backgroundColor: "#e9ecef",
                    padding: "2px 6px",
                    borderRadius: "4px",
                  }}
                >
                  &lt;!DOCTYPE html&gt;
                </code>{" "}
                tarayıcıya bu belgenin HTML5 standardında yazıldığını söyler. Bu
                sayede tarayıcı doğru render modunu kullanır.
              </Typography>
            </Paper>

            <Paper
              elevation={0}
              sx={{
                p: 3,
                backgroundColor: "#f8f9fa",
                borderRadius: 2,
                border: "1px solid rgba(107, 108, 112, 0.08)",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
              }}
            >
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 600,
                  color: "#2b2a2a",
                  mb: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                }}
              >
                2. HTML Elementi
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "#4b4c50", lineHeight: 1.6 }}
              >
                <code
                  style={{
                    backgroundColor: "#e9ecef",
                    padding: "2px 6px",
                    borderRadius: "4px",
                  }}
                >
                  &lt;html lang="tr"&gt;
                </code>{" "}
                tüm HTML içeriğini sarar. lang="tr" özniteliği sayfa dilini
                belirtir ve erişilebilirlik açısından önemlidir.
              </Typography>
            </Paper>

            <Paper
              elevation={0}
              sx={{
                p: 3,
                backgroundColor: "#f8f9fa",
                borderRadius: 2,
                border: "1px solid rgba(107, 108, 112, 0.08)",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
              }}
            >
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: 600, color: "#2b2a2a", mb: 1 }}
              >
                3. Head Bölümü
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "#4b4c50", lineHeight: 1.6 }}
              >
                Meta bilgiler, CSS dosyaları, sayfa başlığı gibi tarayıcı ve
                arama motorları için önemli bilgileri içerir. Kullanıcı
                tarafından görülmez.
              </Typography>
            </Paper>

            <Paper
              elevation={0}
              sx={{
                p: 3,
                backgroundColor: "#f8f9fa",
                borderRadius: 2,
                border: "1px solid rgba(107, 108, 112, 0.08)",
              }}
            >
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 600,
                  color: "#2b2a2a",
                  mb: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                }}
              >
                4. Body Bölümü
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "#4b4c50", lineHeight: 1.6 }}
              >
                Kullanıcının gördüğü tüm içerik burada yer alır: metin,
                görseller, bağlantılar, formlar ve diğer HTML elementleri.
              </Typography>
            </Paper>
          </Stack>
        </Box>

        <Divider
          sx={{
            my: 5,
            borderColor: "rgba(0,0,0,0.06)",
            mx: { xs: 2, md: 4 },
            maxWidth: 900,
          }}
        />

        {/* Next Steps Section */}

        <Divider sx={{ my: 3, borderColor: "rgba(0,0,0,0.08)" }} />

        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            fontSize: { xs: "1rem", md: "1.1rem" },
            textAlign: "left",
            ml: { xs: 2, md: 4 },
            mt: 2,
          }}
        >
          Nereden devam etmeli?
        </Typography>
        <Typography
          variant="body2"
          sx={{
            ml: { xs: 2, md: 4 },
            mt: 1,
            color: "#4b4c50",
            maxWidth: 900,
          }}
        >
          Sıradaki konu: <strong>"İlk Sayfa: title, meta, charset"</strong>.
          Head bölümündeki temel meta etiketleri ve sayfa başlığının nasıl
          belirleneceğini öğreneceğiz.
        </Typography>
      </Box>
    </Box>
    </Fade>
  );
}
