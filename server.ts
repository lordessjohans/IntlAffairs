import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

const PORT = 3000;

async function startServer() {
  const app = express();
  app.use(express.json());

  // Initialize Gemini client lazily
  let ai: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI {
    if (!ai) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        console.warn("GEMINI_API_KEY is not defined in environment variables.");
      }
      ai = new GoogleGenAI({
        apiKey: apiKey || "MOCK_KEY",
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
    return ai;
  }

  // API endpoint for Intent Search & Dataset Matching
  app.post("/api/intent-search", async (req, res) => {
    try {
      const { intent, role } = req.body;
      if (!intent) {
        return res.status(400).json({ error: "Intent query is required" });
      }

      const client = getGeminiClient();
      const apiKey = process.env.GEMINI_API_KEY;

      // Fallback content if API key is not configured or fails
      const getFallbackData = (q: string) => ({
        analyzedIntent: `Exchange student seeking engagement for: ${q}`,
        category: q.toLowerCase().includes("house") || q.toLowerCase().includes("room") ? "housing" :
                  q.toLowerCase().includes("tutor") || q.toLowerCase().includes("teach") ? "tutoring" :
                  q.toLowerCase().includes("meet") || q.toLowerCase().includes("party") ? "meetup" : "moving_help",
        targetLocation: "Global Matching",
        symbolicCode: `✦ [SEC-INTENT-${Math.floor(Math.random() * 900) + 100}] ❖ [LOC-GL] ◈ [CHAR-SEC]`,
        characterMatrix: [
          "0x89A2  ✦  0x4F8E  ❖  0x11B3",
          "0xBD99  ◈  0xE3A0  ◆  0x78D1",
          "0x33C4  ✹  0x92FF  ✚  0xAC00",
          "0xF02A  ☼  0xBC88  ★  0x14D5"
        ],
        factualDatasets: [
          {
            name: "UN Host Nation Accommodation Indices",
            provider: "UN Population Division",
            urlDescription: "UN Database on Youth & Student Migration Trends",
            type: "Open Repository / XLSX",
            description: "Provides granular breakdown of cost of living and availability indicators for international exchanges."
          },
          {
            name: "International Student Support Registry API",
            provider: "Open Knowledge Foundation",
            urlDescription: "OpenData Hub - Global Student Support Initiatives",
            type: "REST JSON API",
            description: "Lists regional volunteer-driven support systems, average transit costs, and peer mentor response times."
          }
        ],
        smartRecommendations: [
          "Perform symbolic check validation in the The Only Intentional Search Browser dashboard.",
          "Activate verified mentor consultations if subscription is premium.",
          "Leverage secure moving payment gateway deposit protections for safe holding escrow."
        ]
      });

      if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey === "MOCK_KEY") {
        console.log("Using backup rule-based engine due to missing Gemini API key.");
        return res.json(getFallbackData(intent));
      }

      console.log(`Querying Gemini (gemini-3.5-flash) for intent: "${intent}"`);
      const systemInstruction = `You are the AI engine powering "The Only Intentional Search Browser" for exchange students and mentors.
Your task is to analyze the user's freeform student or mentor "Intent" description and output a structured JSON analysis.
You must return only valid JSON matches. Keep the response accurate and aligned with the user requests.

JSON response schema structure:
{
  "analyzedIntent": "string - Short refined description of request context",
  "category": "housing" | "tutoring" | "meetup" | "moving_help",
  "targetLocation": "string - Country, region, or city detected",
  "symbolicCode": "string - A secure cipher code representing intent factors with unicode symbols e.g. '✦ [SYS-INT-891] ✥ [LOC-DE] ❖'",
  "characterMatrix": ["array of 4 strings representing a matrix of security characters/hex glyphs for secure proprietary data representation"],
  "factualDatasets": [
    {
      "name": "string - Name of highly relevant real-world open public dataset useful for further research",
      "provider": "string - The provider of the dataset, e.g. WHO, UNESCO, Eurostat, World Bank",
      "urlDescription": "string - Description of how to search or query this dataset online",
      "type": "string - Data format, e.g. CSV, REST API, JSON database",
      "description": "string - Clear, helpful description of how this dataset is useful for researching this relocation or study intent"
    }
  ],
  "smartRecommendations": [
    "string - Actionable step 1",
    "string - Actionable step 2",
    "string - Actionable step 3"
  ]
}`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Analyze this student/relocation intent. Keep in mind subscription model limitations and payment gateway requirements for safety. Intent query: "${intent}"`,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          temperature: 0.2
        }
      });

      const responseText = response.text || "";
      console.log("Gemini response text:", responseText);
      try {
        const parsed = JSON.parse(responseText.trim());
        return res.json(parsed);
      } catch (e) {
        console.error("Failed to parse JSON response from Gemini, raw response was:", responseText);
        return res.json(getFallbackData(intent));
      }
    } catch (err: any) {
      console.error("Intent search error:", err);
      res.status(500).json({ error: "Failed to process intent query due to server error" });
    }
  });

  // API endpoint for simulated payment subscription check / process
  app.post("/api/charge-subscription", (req, res) => {
    const { email, role, cardNum, tier } = req.body;
    if (!email || !role || !cardNum) {
      return res.status(400).json({ error: "Missing required billing details" });
    }
    // Simulate payment transaction
    const transId = "TXN-" + Math.floor(Math.random() * 9000000) + 1000000;
    res.json({
      success: true,
      transactionId: transId,
      amountPaid: tier === "unlimited" ? 39.99 : 14.99,
      status: "Settled",
      activatedBadge: "Secure Member Badge Activated"
    });
  });

  // API endpoint for student transfers & housing deposit escrow sandbox
  app.post("/api/escrow-deposit", (req, res) => {
    const { studentName, postTitle, amount, cardNum, routing } = req.body;
    if (!studentName || !amount || !cardNum) {
      return res.status(400).json({ error: "Incomplete payment data for deposit protection" });
    }
    const receiptNum = "DEP-" + Math.floor(Math.random() * 800000) + 200000;
    res.json({
      success: true,
      receiptNumber: receiptNum,
      escrowHoldId: "ESCROW-" + Math.floor(Math.random() * 90000) + 10000,
      timestamp: new Date().toISOString(),
      securedBy: "The Only Intentional Cryptographic Engine",
      message: `Deposit of $${amount} successfully held in custodial escrow to secure ${postTitle || "housing assistance"}!`
    });
  });

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
