import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemButton,
  Typography,
  ListItemIcon,
  Divider,
  useTheme,
  useMediaQuery,
  Box,
} from "@mui/material";
import Collapse from "@mui/material/Collapse";
import { ExpandLess, ExpandMore, ChevronRight } from "@mui/icons-material";
import logo from "../assets/Logo.png";
import AssistantPhotoIcon from "@mui/icons-material/AssistantPhoto";
import HomeIcon from "@mui/icons-material/Home";

const drawerWidth = 400;

function Sidebar({ mobileOpen, handleDrawerToggle }) {
  const [openHtml, setOpenHtml] = useState(false);
  const [openJs, setOpenJs] = useState(false);
  const [openHtmlIntro, setOpenHtmlIntro] = useState(false);
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => {
    if (location.pathname.startsWith("/html/")) {
      setOpenHtml(true);
      setOpenHtmlIntro(true);
    }
  }, [location.pathname]);

  const handleClickHtml = () => setOpenHtml((prev) => !prev);
  const handleClickJs = () => setOpenJs((prev) => !prev);

  const htmlTopics = [
    {
      title: "HTML'e Giriş",
      children: [
        "HTML Nedir?",
        "Temel Yapı (doctype, html, head, body)",
        "İlk Sayfa: title, meta, charset",
        "Yorumlar (<!-- -->)",
        "Boşluk ve Özel Karakterler",
        "Geliştirici Araçları ile İnceleme",
      ],
    },
    { title: "Belge Yapısı ve Temel Etiketler" },
    { title: "Başlıklar, Paragraflar ve Metin Biçimlendirme" },
    { title: "Listeler (ul, ol, li)" },
    { title: "Bağlantılar (a) ve Navigasyon" },
    { title: "Görseller (img) ve Alternatif Metin" },
    { title: "Tablolar (table, tr, td)" },
    { title: "Formlar (form, input, label)" },
    { title: "Semantik HTML (header, nav, main, footer)" },
    { title: "Meta Etiketleri ve Temel SEO" },
  ];

  const jsTopics = [
    "JavaScript'e Giriş",
    "Değişkenler (let, const, var) ve Veri Tipleri",
    "Operatörler",
    "Koşullar (if/else, switch)",
    "Döngüler (for, while, for...of)",
    "Fonksiyonlar ve Scope",
    "Diziler ve Nesneler",
    "DOM Manipülasyonu Temelleri",
    "Olaylar (Events) ve Event Listener'lar",
    "ES6+ Temelleri (Arrow Functions, Destructuring)",
    "JSON ve Fetch API ile Veri Çekme",
    "Hatalar ve Try/Catch",
  ];

  const siteLinks = [{ label: "Ana Sayfa", icon: <HomeIcon />, to: "/" }];

  const drawerContent = (
    <>
      <div style={{ display: "flex", alignItems: "center", marginLeft: 30 }}>
        <img src={logo} alt="Devory Logo" style={{ width: 40, height: 40 }} />
        <Typography
          variant="h4"
          color="initial"
          sx={{
            px: 2,
            pt: 0,
            pb: 2,
            color: "#fff",
            textAlign: "left",
            fontWeight: "500",
            fontFamily: "Lexend Deca, sans-serif",
            ml: 2,
            mt: 2,
            fontSize: "1.6rem",
          }}
        >
          Devory
        </Typography>
      </div>

      <Divider sx={{ mx: 2, my: 1, borderColor: "rgba(255,255,255,0.08)" }} />

      <List>
        <Typography
          variant="h4"
          color="initial"
          sx={{
            fontSize: "1rem",
            color: "#bbbcbf",
            textAlign: "left",
            ml: 4,
            mt: 3,
            mb: 1,
            fontWeight: "200",
            fontFamily: "Heebo, sans-serif",
          }}
        >
          Website Araçları -
        </Typography>

        {siteLinks.map((link) => (
          <ListItem disablePadding key={link.label}>
            <ListItemButton
              disableRipple
              component={Link}
              to={link.to}
              selected={location.pathname === link.to}
              onClick={isMobile ? handleDrawerToggle : undefined}
              sx={{
                borderRadius: 0.2,
                mx: 2,
                mb: 0.5,
                px: 2,
                py: 1.1,
                "& .MuiListItemText-primary": {
                  paddingBottom: "6px",
                  borderBottom: "2px solid transparent",
                  transition: "border-color 200ms ease, color 200ms ease",
                },
                "&:hover .MuiListItemText-primary": {
                  borderBottomColor: "rgba(255,255,255,0.35)",
                },
                "&.Mui-selected": { backgroundColor: "#25262b8f" },
                "&.Mui-selected .MuiListItemIcon-root": { color: "#ffffff" },
                "&.Mui-selected .MuiListItemText-primary": {
                  fontWeight: 700,
                  borderBottomColor: "#d6d6d6ff",
                },
                "&:active": { transform: "scale(0.995)" },
              }}
            >
              <ListItemIcon sx={{ minWidth: 36, color: "#bfc5d0" }}>
                {link.icon}
              </ListItemIcon>
              <ListItemText
                primary={link.label}
                primaryTypographyProps={{
                  fontWeight: 500,
                  letterSpacing: 0.2,
                  fontFamily: "Heebo, sans-serif",
                  fontSize: "0.875rem",
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      {/* HTML Section */}
      <List>
        <Typography
          variant="h4"
          color="initial"
          sx={{
            fontSize: "1rem",
            color: "#bbbcbf",
            textAlign: "left",
            ml: 4,
            mt: 4,
            mb: 1,
            fontWeight: "200",
            fontFamily: "Heebo, sans-serif",
          }}
        >
          HTML Dersleri -
        </Typography>
        <ListItem disablePadding>
          <ListItemButton
            onClick={handleClickHtml}
            selected={openHtml}
            disableRipple
            sx={{
              borderRadius: 0.2,
              mx: 2,
              mb: 0.5,
              px: 2,
              py: 1.2,
              "&.Mui-selected": { backgroundColor: "#282829ff" },
              "&:active": { transform: "scale(0.995)" },
            }}
          >
            <ListItemIcon sx={{ minWidth: 36, color: "#bfc5d0" }}>
              <AssistantPhotoIcon sx={{ fontSize: "1.2rem" }} />
            </ListItemIcon>
            <ListItemText
              primary="HTML"
              primaryTypographyProps={{ fontWeight: 600, letterSpacing: 0.2 }}
            />
            {openHtml ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
        </ListItem>

        <Collapse in={openHtml} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            {htmlTopics.map((topic) => (
              <div key={topic.title}>
                <ListItem disablePadding>
                  <ListItemButton
                    disableRipple
                    onClick={
                      topic.children
                        ? () => setOpenHtmlIntro((p) => !p)
                        : undefined
                    }
                    sx={{
                      pl: 6,
                      pr: 2,
                      py: 1,
                      mx: 2,
                      mb: 0.25,
                      borderRadius: 1.25,
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 28, color: "#9aa0a6" }}>
                      <ChevronRight fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary={topic.title} />
                    {topic.children ? (
                      openHtmlIntro ? (
                        <ExpandLess />
                      ) : (
                        <ExpandMore />
                      )
                    ) : null}
                  </ListItemButton>
                </ListItem>

                {topic.children && (
                  <Collapse in={openHtmlIntro} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                      {topic.children.map((child, idx) => {
                        const isHtmlNedir = child === "HTML Nedir?";
                        const isTemelYapi = child === "Temel Yapı (doctype, html, head, body)";
                        let to = undefined;
                        if (isHtmlNedir) to = "/html/html-nedir";
                        if (isTemelYapi) to = "/html/temel-yapi";
                        
                        const selected = 
                          (isHtmlNedir && location.pathname === "/html/html-nedir") ||
                          (isTemelYapi && location.pathname === "/html/temel-yapi");
                        
                        return (
                          <ListItem disablePadding key={child}>
                            <ListItemButton
                              disableRipple
                              component={to ? Link : undefined}
                              to={to}
                              selected={!!selected}
                              onClick={isMobile && to ? handleDrawerToggle : undefined}
                              sx={{
                                pl: 9,
                                pr: 2,
                                py: 0.9,
                                mx: 2,
                                mb: 0.2,
                                borderRadius: 1.25,
                                "&.Mui-selected": {
                                  backgroundColor: "#282829",
                                },
                                "&:active": { transform: "scale(0.995)" },
                              }}
                            >
                              <ListItemIcon
                                sx={{
                                  minWidth: 24,
                                  color: "#9aa0a6",
                                  justifyContent: "center",
                                }}
                              >
                                <Typography
                                  variant="caption"
                                  sx={{ color: "#9aa0a6", fontWeight: 700 }}
                                >
                                  {idx + 1}
                                </Typography>
                              </ListItemIcon>
                              <ListItemText primary={child} />
                            </ListItemButton>
                          </ListItem>
                        );
                      })}
                    </List>
                  </Collapse>
                )}
              </div>
            ))}
          </List>
        </Collapse>
      </List>

      {/* JavaScript Section */}
      <List>
        <Typography
          variant="h4"
          color="initial"
          sx={{
            fontSize: "1rem",
            color: "#bbbcbf",
            textAlign: "left",
            ml: 4,
            mt: 4,
            mb: 1,
            fontWeight: "200",
            fontFamily: "Heebo, sans-serif",
          }}
        >
          JavaScript Dersleri -
        </Typography>
        <ListItem disablePadding>
          <ListItemButton
            onClick={handleClickJs}
            selected={openJs}
            disableRipple
            sx={{
              borderRadius: 0.2,
              mx: 2,
              mb: 0.5,
              px: 2,
              py: 1.2,
              "&.Mui-selected": { backgroundColor: "#282829ff" },
              "&:active": { transform: "scale(0.995)" },
            }}
          >
            <ListItemIcon sx={{ minWidth: 36, color: "#bfc5d0" }}>
              <AssistantPhotoIcon sx={{ fontSize: "1.2rem" }} />
            </ListItemIcon>
            <ListItemText
              primary="JavaScript"
              primaryTypographyProps={{ fontWeight: 600, letterSpacing: 0.2 }}
            />
            {openJs ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
        </ListItem>

        <Collapse in={openJs} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            {jsTopics.map((item, idx) => (
              <ListItem disablePadding key={item}>
                <ListItemButton
                  disableRipple
                  sx={{
                    pl: 6,
                    pr: 2,
                    py: 1,
                    mx: 2,
                    mb: 0.25,
                    borderRadius: 1.25,
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 28,
                      color: "#9aa0a6",
                      justifyContent: "center",
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{ color: "#9aa0a6", fontWeight: 700 }}
                    >
                      {idx + 1}
                    </Typography>
                  </ListItemIcon>
                  <ListItemText primary={item} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Collapse>
      </List>
    </>
  );

  return (
    <Box>
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile.
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            backgroundColor: "#151619",
            color: "#fff",
            fontFamily: "Heebo, sans-serif",
            overflowY: "auto",
            "& .MuiListItemButton-root": {
              cursor: "pointer",
              borderRadius: 2,
              transition: "background-color 0.25s ease, transform 0.08s ease",
            },
            "& .MuiListItemButton-root:hover": {
              backgroundColor: "#282829",
              transform: "scale(1.02) translateX(6px)",
              transition: "all 0.4s ease",
            },
            "& .MuiListItemIcon-root": {
              color: "#fff",
            },
          },
        }}
      >
        {drawerContent}
      </Drawer>
      
      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
            backgroundColor: "#151619",
            color: "#fff",
            fontFamily: "Heebo, sans-serif",
            overflowY: "auto",
            "& .MuiListItemButton-root": {
              cursor: "pointer",
              borderRadius: 2,
              transition: "background-color 0.25s ease, transform 0.08s ease",
            },
            "& .MuiListItemButton-root:hover": {
              backgroundColor: "#282829",
              transform: "scale(1.02) translateX(6px)",
              transition: "all 0.4s ease",
            },
            "& .MuiListItemIcon-root": {
              color: "#fff",
            },
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
}

export default Sidebar;
