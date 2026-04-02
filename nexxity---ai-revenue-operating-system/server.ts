import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Final Robust Proxy for Google Script
  app.post("/api/submit-call", async (req, res) => {
    // Using the exact URL provided in your latest request
    const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx40ySqqQnoPpk4_MZULH3CA2oQtlXu5bAfrqhxXwMaGCNSfXFM61DZq4f6avpTz5n/exec";
    
    try {
      const { NAME, EMAIL, NUMBER, REASON } = req.body;
      
      // Prepare the data as form-urlencoded to match e.parameter in Apps Script
      const params = new URLSearchParams();
      params.append('NAME', String(NAME || '').toUpperCase());
      params.append('MOBILE_NUMBER', String(NUMBER || '').toUpperCase());
      params.append('EMAIL', String(EMAIL || '').toUpperCase());
      params.append('REASON', String(REASON || '').toUpperCase());

      console.log('Submitting to Google Script...');

      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: params.toString(),
        redirect: 'follow' // Essential for Google Apps Script redirects
      });
      
      const responseText = await response.text();
      console.log('Google Script Response:', responseText);

      // If the script returns "SUCCESS" or the response is OK, we consider it a win
      if (response.ok || responseText.includes('SUCCESS')) {
        return res.json({ status: "success", message: "BOOKING SUCCESSFUL" });
      } else {
        return res.status(response.status).json({ 
          error: "SCRIPT ERROR", 
          details: responseText 
        });
      }
    } catch (error) {
      console.error("Critical Proxy Error:", error);
      return res.status(500).json({ 
        error: "SERVER ERROR", 
        message: "COULD NOT CONNECT TO DATABASE" 
      });
    }
  });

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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
