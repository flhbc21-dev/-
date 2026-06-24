import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware to parse JSON and urlencoded request bodies
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // API Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // API: Get TikTok metadata via TikWM
  app.post("/api/download", async (req, res) => {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ error: "الرجاء إدخال رابط مقطع تيك توك" }); // Please enter a TikTok link
    }

    try {
      // Fetch details from TikWM free API
      const response = await fetch("https://www.tikwm.com/api/", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          url: url.trim(),
          hd: "1",
        }),
      });

      if (!response.ok) {
        throw new Error(`TikWM API responded with status ${response.status}`);
      }

      const result = await response.json();
      
      if (result.code === 0 && result.data) {
        return res.json({ success: true, data: result.data });
      } else {
        return res.status(400).json({ 
          success: false, 
          error: result.msg || "فشل تحليل الرابط. يرجى التأكد من أن الرابط صحيح وعام." 
        });
      }
    } catch (error: any) {
      console.error("Error fetching TikTok video info:", error.message);
      return res.status(500).json({ 
        success: false, 
        error: "حدث خطأ أثناء الاتصال بالخادم الداخلي. يرجى المحاولة مرة أخرى لاحقاً." 
      });
    }
  });

  // API: Proxy video download to bypass CORS and force file download attachment
  app.get("/api/proxy-video", async (req, res) => {
    const videoUrl = req.query.url as string;
    const filename = (req.query.filename as string) || "tiktok_no_watermark.mp4";

    if (!videoUrl) {
      return res.status(400).send("Missing video URL");
    }

    try {
      const response = await fetch(videoUrl, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
        }
      });

      if (!response.ok) {
        return res.status(response.status).send(`Failed to fetch video from remote server. Status: ${response.status}`);
      }

      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      res.setHeader("Content-Disposition", `attachment; filename="${encodeURIComponent(filename)}"`);
      res.setHeader("Content-Type", response.headers.get("content-type") || "video/mp4");
      res.setHeader("Content-Length", buffer.length);
      res.send(buffer);
    } catch (error: any) {
      console.error("Error proxying video:", error);
      res.status(500).send("حدث خطأ أثناء تحميل ملف الفيديو من خوادم البث.");
    }
  });

  // API: Proxy audio download to force MP3 download
  app.get("/api/proxy-audio", async (req, res) => {
    const audioUrl = req.query.url as string;
    const filename = (req.query.filename as string) || "tiktok_audio.mp3";

    if (!audioUrl) {
      return res.status(400).send("Missing audio URL");
    }

    try {
      const response = await fetch(audioUrl, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
        }
      });

      if (!response.ok) {
        return res.status(response.status).send(`Failed to fetch audio from remote server. Status: ${response.status}`);
      }

      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      res.setHeader("Content-Disposition", `attachment; filename="${encodeURIComponent(filename)}"`);
      res.setHeader("Content-Type", response.headers.get("content-type") || "audio/mpeg");
      res.setHeader("Content-Length", buffer.length);
      res.send(buffer);
    } catch (error: any) {
      console.error("Error proxying audio:", error);
      res.status(500).send("حدث خطأ أثناء تحميل ملف الصوت.");
    }
  });

  // Vite middleware setup for assets/app bundle serving
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
