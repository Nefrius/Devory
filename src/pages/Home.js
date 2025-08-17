import { Box, Typography, Stack, Button, Chip, Divider, Fade } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CodeIcon from "@mui/icons-material/Code";
import SchoolIcon from "@mui/icons-material/School";
import BoltIcon from "@mui/icons-material/Bolt";
import { useState, useEffect } from "react";

export default function Home() {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setFadeIn(true);
  }, []);

  return (
    <Fade in={fadeIn} timeout={800}>
      <Box sx={{ color: "#2b2a2aff", fontFamily: "Lexend Deca, sans-serif" }}>
      {/* Hero */}
      <Box sx={{ p: 2 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: "bold",
            letterSpacing: "0.1rem",
            fontSize: { xs: "1.6rem", md: "1.9rem" },
            display: "flex",
            textAlign: "left",
            ml: { xs: 2, md: 4 },
            mt: { xs: 6, md: 6 },
          }}
        >
          Modern JavaScript Eğitimi
        </Typography>

        {/* Accent underline */}
        <Box
          sx={{
            ml: { xs: 2, md: 4 },
            mt: 1,
            width: 150,
            height: 4,
            borderRadius: 2,
            background: "linear-gradient(90deg, #686868ff, #585858ff)",
          }}
        />

        <Typography
          variant="h5"
          sx={{
            fontWeight: 600,
            letterSpacing: "0.02rem",
            fontSize: { xs: "1rem", md: "1.2rem" },
            textAlign: "left",
            ml: { xs: 2, md: 4 },
            mt: 2,
            color: "#4b4c50",
          }}
        >
          Kolay konulardan daha zora doğru,
          <br /> basit fakat detaylı bir anlatım
        </Typography>

        {/* Highlights */}
        <Stack
          direction="row"
          spacing={1}
          sx={{ ml: { xs: 2, md: 4 }, mt: 2, flexWrap: "wrap" }}
        >
          <Chip
            icon={<CheckCircleOutlineIcon />}
            label="Temel ➜ İleri"
            variant="outlined"
          />
          <Chip icon={<BoltIcon />} label="ES6+" variant="outlined" />
          <Chip icon={<CodeIcon />} label="Pratik Odaklı" variant="outlined" />
          <Chip icon={<SchoolIcon />} label="Adım Adım" variant="outlined" />
        </Stack>

        {/* CTAs */}
        <Stack
          direction="row"
          spacing={1.5}
          sx={{ ml: { xs: 2, md: 4 }, mt: 2 }}
        >
          <Button
            variant="contained"
            disableElevation
            sx={{ backgroundColor: "#494949ff", color: "#ffffff" }}
          >
            Başlarken
          </Button>
          <Button
            variant="outlined"
            sx={{ borderColor: "#494949ff", color: "#494949ff" }}
          >
            Müfredat
          </Button>
        </Stack>
      </Box>

      <Divider sx={{ my: 3, borderColor: "rgba(0,0,0,0.08)" }} />

      {/* Site Hakkında (Orta bölüm) */}
      <Box sx={{ p: 2 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: "bold",
            letterSpacing: "0.1rem",
            fontSize: { xs: "1.4rem", md: "1.7rem" },
            textAlign: "left",
            ml: { xs: 2, md: 4 },
            mt: { xs: 2, md: 2 },
          }}
        >
          Site Hakkında
        </Typography>
        <Box
          sx={{
            ml: { xs: 2, md: 4 },
            mt: 1,
            width: 160,
            height: 4,
            borderRadius: 2,
            background: "linear-gradient(90deg, #686868ff, #585858ff)",
          }}
        />
        <Typography
          variant="h6"
          sx={{
            fontWeight: 500,
            fontSize: { xs: "0.95rem", md: "1.05rem" },
            textAlign: "left",
            ml: { xs: 2, md: 4 },
            mt: 2,
            color: "#4b4c50",
            maxWidth: 900,
          }}
        >
          Devory; HTML ve JavaScript odaklı, temelden ileriye uzanan bir öğrenme
          deneyimi sunar. Adım adım ilerleyen anlatım, pratik örnekler ve iyi
          tasarlanmış içerik yapısıyla kısa sürede sağlam bir temel edinmeni
          hedefler.
        </Typography>
        <Stack spacing={1} sx={{ ml: { xs: 2, md: 4 }, mt: 2, display: "flex", alignItems: "flex-start" }}>
          <Typography variant="body2" sx={{ color: "#4b4c50" }}>
            • Temelden ileriye anlaşılır müfredat
          </Typography>
          <Typography variant="body2" sx={{ color: "#4b4c50" }}>
            • Kısa, pratik ve proje odaklı örnekler
          </Typography>
          <Typography variant="body2" sx={{ color: "#4b4c50" }}>
            • Modern standartlar: ES6+, semantik HTML
          </Typography>
        </Stack>
      </Box>

      <Divider sx={{ my: 3, borderColor: "rgba(0,0,0,0.08)" }} />

      {/* Teknolojiler ve Eğitimler (Alt bölüm) */}
      <Box sx={{ p: 2 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: "bold",
            letterSpacing: "0.1rem",
            fontSize: { xs: "1.4rem", md: "1.7rem" },
            textAlign: "left",
            ml: { xs: 2, md: 4 },
            mt: { xs: 2, md: 2 },
          }}
        >
          Kullandığımız Teknolojiler
        </Typography>
        <Stack
          direction="row"
          spacing={1}
          sx={{
            ml: { xs: 2, md: 4 },
            mt: 2,
            flexWrap: "wrap",
            display: "flex",
            alignItems: "left",
          }}
        >
          <Chip label="React" variant="outlined" />
          <Chip label="Material UI" variant="outlined" />
          <Chip label="React Router" variant="outlined" />
          <Chip label="Jest + RTL" variant="outlined" />
          <Chip label="ESLint" variant="outlined" />
        </Stack>

        <Typography
          variant="h4"
          sx={{
            fontWeight: "bold",
            letterSpacing: "0.1rem",
            fontSize: { xs: "1.4rem", md: "1.7rem" },
            textAlign: "left",
            ml: { xs: 2, md: 4 },
            mt: { xs: 4, md: 4 },
          }}
        >
          Eğitimler
        </Typography>
        <Stack
          direction="row"
          spacing={1}
          sx={{ ml: { xs: 2, md: 4 }, mt: 2, flexWrap: "wrap" }}
        >
          <Chip icon={<CodeIcon />} label="HTML Başlangıç" variant="outlined" />
          <Chip
            icon={<BoltIcon />}
            label="JavaScript Temelleri"
            variant="outlined"
          />
          <Chip
            icon={<SchoolIcon />}
            label="Uygulama Alıştırmaları"
            variant="outlined"
          />
        </Stack>
      </Box>
    </Box>
    </Fade>
  );
}
