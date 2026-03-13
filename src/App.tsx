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
  CircularProgress,
  Divider,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Ruler, Weight, Sparkles, X, ChevronLeft } from "lucide-react";
import ReactMarkdown from "react-markdown";

const theme = createTheme({
  palette: {
    primary: {
      main: "#6366f1",
      light: "#818cf8",
      dark: "#4f46e5",
    },
    secondary: {
      main: "#ec4899",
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
});

function App() {
  const [photo, setPhoto] = useState<{ file: File; preview: string } | null>(null);
  const [height, setHeight] = useState<string>("");
  const [weight, setWeight] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const preview = URL.createObjectURL(file);
      setPhoto({ file, preview });
    }
  };

  const handleClearPhoto = () => setPhoto(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!photo || !height || !weight) return;

    setLoading(true);
    setReport(null);

    const formData = new FormData();
    formData.append("photo", photo.file);
    formData.append("height", height);
    formData.append("weight", weight);

    try {
      const response = await fetch("/api/consult", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to get consulting report");
      }

      const data = await response.json();
      setReport(data.report);
    } catch (error) {
      console.error(error);
      alert("보고서를 가져오는 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setReport(null);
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
        <Container maxWidth={report ? "md" : "sm"}>
          <AnimatePresence mode="wait">
            {!report ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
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
                  }}
                >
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
                      AI가 완벽한 스타일을 제안해 드립니다.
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
                        {photo ? (
                          <Box style={{ position: "relative" }}>
                            <Avatar
                              src={photo.preview}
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
                          </Box>
                        ) : (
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
                        )}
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
                      disabled={loading || !photo || !height || !weight}
                      sx={{
                        height: 56,
                        fontSize: "1.1rem",
                        background: "linear-gradient(90deg, #6366f1, #ec4899)",
                      }}
                    >
                      {loading ? <CircularProgress size={24} color="inherit" /> : "스타일링 시작하기"}
                    </Button>
                  </form>
                </Paper>
              </motion.div>
            ) : (
              <motion.div
                key="report"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.5 }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: { xs: 3, md: 5 },
                    background: "#fff",
                    borderRadius: 6,
                    position: "relative",
                  }}
                >
                  <Button
                    startIcon={<ChevronLeft size={20} />}
                    onClick={handleBack}
                    sx={{ mb: 3, color: "text.secondary" }}
                  >
                    다시 입력하기
                  </Button>

                  <Box sx={{ mb: 4 }}>
                    <Typography variant="h4" color="primary.main" gutterBottom>
                      AI 스타일링 보고서
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {height}cm / {weight}kg 정보를 바탕으로 분석된 결과입니다.
                    </Typography>
                  </Box>

                  <Divider sx={{ mb: 4 }} />

                  <Box
                    sx={{
                      "& h1, & h2, & h3": { color: "primary.main", mt: 3, mb: 2 },
                      "& p": { lineHeight: 1.7, color: "text.primary", mb: 2 },
                      "& ul, & ol": { pl: 3, mb: 2 },
                      "& li": { mb: 1 },
                    }}
                  >
                    <ReactMarkdown>{report}</ReactMarkdown>
                  </Box>

                  <Button
                    fullWidth
                    variant="outlined"
                    size="large"
                    sx={{ mt: 4 }}
                    onClick={() => window.print()}
                  >
                    보고서 저장하기 (PDF)
                  </Button>
                </Paper>
              </motion.div>
            )}
          </AnimatePresence>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
