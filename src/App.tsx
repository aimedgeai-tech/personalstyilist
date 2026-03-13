import React, { useState, useRef } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  InputAdornment,
  ThemeProvider,
  createTheme,
  CssBaseline,
  IconButton,
  Avatar,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Ruler, Weight, Sparkles, X } from "lucide-react";

// Modern theme configuration
const theme = createTheme({
  palette: {
    primary: {
      main: "#6366f1", // Indigo
      light: "#818cf8",
      dark: "#4f46e5",
    },
    secondary: {
      main: "#ec4899", // Pink
    },
    background: {
      default: "#f8fafc",
    },
  },
  typography: {
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
    h4: {
      fontWeight: 800,
      letterSpacing: "-0.025em",
    },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          padding: "12px 24px",
          transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow: "0 10px 15px -3px rgba(99, 102, 241, 0.3)",
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.02)",
        },
      },
    },
  },
});

function App() {
  const [photo, setPhoto] = useState<string | null>(null);
  const [height, setHeight] = useState<string>("");
  const [weight, setWeight] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClearPhoto = () => setPhoto(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ photo, height, weight });
    alert("Profile saved! Now we can start styling.");
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%)",
          py: 4,
          px: 2,
        }}
      >
        <Container maxWidth="sm">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3, md: 5 },
                background: "rgba(255, 255, 255, 0.9)",
                backdropFilter: "blur(10px)",
                borderRadius: 6,
                border: "1px solid rgba(255, 255, 255, 0.6)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Decorative accent */}
              <Box
                sx={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 4,
                  background: "linear-gradient(90deg, #6366f1, #ec4899)",
                }}
              />

              <Box sx={{ textAlign: "center", mb: 4 }}>
                <Box
                  sx={{
                    display: "inline-flex",
                    p: 1.5,
                    borderRadius: 4,
                    bgcolor: "rgba(99, 102, 241, 0.1)",
                    color: "primary.main",
                    mb: 2,
                  }}
                >
                  <Sparkles size={32} />
                </Box>
                <Typography variant="h4" color="text.primary" gutterBottom>
                  Personal Stylist
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  당신의 신체 정보와 사진을 입력해 주세요.<br />
                  완벽한 스타일을 제안해 드립니다.
                </Typography>
              </Box>

              <form onSubmit={handleSubmit}>
                <Box sx={{ mb: 4, textAlign: "center" }}>
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    ref={fileInputRef}
                    onChange={handlePhotoUpload}
                  />
                  <Box sx={{ position: "relative", display: "inline-block" }}>
                    <AnimatePresence mode="wait">
                      {photo ? (
                        <motion.div
                          key="photo"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                          style={{ position: "relative" }}
                        >
                          <Avatar
                            src={photo}
                            sx={{
                              width: 140,
                              height: 140,
                              boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
                              border: "4px solid #fff",
                            }}
                          />
                          <IconButton
                            onClick={handleClearPhoto}
                            size="small"
                            sx={{
                              position: "absolute",
                              top: -8,
                              right: -8,
                              bgcolor: "error.main",
                              color: "white",
                              "&:hover": { bgcolor: "error.dark" },
                            }}
                          >
                            <X size={16} />
                          </IconButton>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="upload"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                        >
                          <Button
                            onClick={() => fileInputRef.current?.click()}
                            sx={{
                              width: 140,
                              height: 140,
                              borderRadius: "50%",
                              display: "flex",
                              flexDirection: "column",
                              gap: 1,
                              bgcolor: "rgba(99, 102, 241, 0.05)",
                              border: "2px dashed #6366f1",
                              "&:hover": {
                                bgcolor: "rgba(99, 102, 241, 0.1)",
                                border: "2px solid #6366f1",
                              },
                            }}
                          >
                            <Camera size={28} />
                            <Typography variant="caption" sx={{ fontWeight: 600 }}>
                              사진 업로드
                            </Typography>
                          </Button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Box>
                </Box>

                <Box sx={{ display: "flex", gap: 2, mb: 4 }}>
                  <TextField
                    fullWidth
                    label="키 (Height)"
                    variant="outlined"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder="170"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Ruler size={20} />
                        </InputAdornment>
                      ),
                      endAdornment: <InputAdornment position="end">cm</InputAdornment>,
                    }}
                  />
                  <TextField
                    fullWidth
                    label="몸무게 (Weight)"
                    variant="outlined"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="65"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Weight size={20} />
                        </InputAdornment>
                      ),
                      endAdornment: <InputAdornment position="end">kg</InputAdornment>,
                    }}
                  />
                </Box>

                <Button
                  fullWidth
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={!photo || !height || !weight}
                  sx={{
                    height: 56,
                    fontSize: "1.1rem",
                    background: "linear-gradient(90deg, #6366f1, #ec4899)",
                    "&:disabled": {
                      background: "#e2e8f0",
                    },
                  }}
                >
                  스타일링 시작하기
                </Button>
              </form>
            </Paper>
          </motion.div>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
