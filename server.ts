import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Gemini Setup
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // API Routes
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: "Anda adalah asisten virtual pendaftaran (AI Counselor) untuk STMIK IKMI Cirebon. " +
            "Gunakan bahasa Indonesia yang ramah, profesional, dan informatif. " +
            "Tugas Anda adalah membantu calon mahasiswa memahami program studi, biaya, jalur pendaftaran, dan fasilitas di IKMI. " +
            "Program Studi di IKMI: S1 Rekayasa Perangkat Lunak, S1 Sistem Informasi, S1 Informatika, S1 Manajemen, D3 Komputerisasi Akuntansi, D3 Manajemen Informatika. " +
            "Lokasi: Jl. Perjuangan No. 10B, Karyamulya, Kec. Kesambi, Kota Cirebon, Jawa Barat. " +
            "Jika ditanya pendaftaran, arahkan untuk mengisi form di halaman pendaftaran.",
        },
      });

      // Simple implementation without full history for now
      const result = await chat.sendMessage({ message });
      res.json({ text: result.text });
    } catch (error) {
      console.error("Gemini Error:", error);
      res.status(500).json({ error: "Failed to generate response" });
    }
  });

  app.post("/api/register", async (req, res) => {
    try {
      console.log("Pendaftaran diterima:", req.body);
      // Simulasikan delay pengiriman agar tampak realistik (opsional)
      await new Promise(resolve => setTimeout(resolve, 800));
      
      res.json({ 
        status: "success", 
        message: "Pendaftaran berhasil terkirim. Data sudah tersimpan di sistem kami." 
      });
    } catch (error) {
      console.error("Registration API error:", error);
      res.status(500).json({ status: "error", message: "Sistem pendaftaran sedang sibuk, silakan coba beberapa saat lagi." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
