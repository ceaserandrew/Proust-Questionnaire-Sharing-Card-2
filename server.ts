import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini safely to prevent crashing on boot if the key is missing
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Cognitive profile analysis endpoint
app.post("/api/profile/analyze", async (req, res) => {
  const { name, answers } = req.body;

  if (!answers || Object.keys(answers).length === 0) {
    return res.status(400).json({ error: "Answers are required for analysis." });
  }

  // Build a string from the answers for context
  const answersString = Object.entries(answers)
    .map(([qId, val]) => `Question [${qId}]: "${val}"`)
    .join("\n");

  const client = getGeminiClient();

  if (!client) {
    // Elegant fallback simulation if no API key is provided
    let hash = 0;
    const strName = String(name || "ANONYMOUS");
    for (let i = 0; i < strName.length; i++) {
      hash += strName.charCodeAt(i);
    }
    
    const fragmentNum = (hash % 9000) + 1000;
    
    // Procedural generation based on responses length or content highlights
    const answersJoined = Object.values(answers).join(" ").toLowerCase();
    const len = answersJoined.length;
    
    // Choose dimensions based on answer themes
    let dim1 = { name: "Existential Depth", value: Math.max(45, (hash * 3) % 40 + 55) };
    let dim2 = { name: "Tempered Ambition", value: Math.max(40, (len * 7) % 45 + 50) };
    let dim3 = { name: "Aesthetic Romanticism", value: Math.max(50, ((hash + len) * 2) % 35 + 63) };

    if (answersJoined.includes("fear") || answersJoined.includes("scare") || answersJoined.includes("lone")) {
      dim1 = { name: "Stoic Resilience", value: Math.max(60, (len * 11) % 30 + 68) };
    }
    if (answersJoined.includes("create") || answersJoined.includes("art") || answersJoined.includes("mind") || answersJoined.includes("write")) {
      dim3 = { name: "Cognitive Curiosity", value: Math.max(70, (len * 9) % 25 + 74) };
    }
    if (answersJoined.includes("achieve") || answersJoined.includes("work") || answersJoined.includes("world") || answersJoined.includes("future")) {
      dim2 = { name: "Systemic Ambition", value: Math.max(65, (hash * 5) % 28 + 70) };
    }

    const mockAssessments = [
      "A preserved consciousness exhibiting a strong tension between analytical observation and poetic resignation.",
      "The profile traces a cognitive architecture that thrives on rigorous restraint and high existential precision.",
      "A mind suspended cleanly between future-forward simulation and a deep, archaic record of human reflection.",
      "Possesses an intensely custom interior landscape. High density of speculative thought with trace values of active melancholy.",
      "A cognitive record marked by sharp intellectual sovereignty. The subject views existence as an artifact to be preserved rather than completed."
    ];
    const assessment = mockAssessments[hash % mockAssessments.length];

    return res.json({
      fragmentId: `Identity Fragment #0${fragmentNum}`,
      signals: [dim1, dim2, dim3],
      assessment,
      isMock: true
    });
  }

  try {
    const prompt = `You are an elite, cold, intellectual cognitive profiling AI for the OasisBio platform.
OasisBio creates premium futuristic identity database archives of human hearts and minds using their Proust Questionnaire records.

Analyze the user's questionnaire answers and output three analytical personality dimensions with percentages (e.g., 91%, 87%, 73%) that capture their inner essence, a subtle identity fragment ID, and a 1-2 sentence profound, philosophical character assessment.

User Name: "${name || "Anonymous User"}"
User Answers:
${answersString}

The dimensions should be minimalist and sci-fi-bento styled (e.g. "Rational Solitude", "Tempered Ambition", "Cognitive Rigor", "Poetic Nihilism", "Primal Curiosity", "Stoic Sincerity"). Avoid marketing keywords. Avoid standard cheerful HR keywords like "Team Player" or "Friendly". They must feel analytical, academic, and deeply intellectual.

Provide your output strictly in JSON format. Do not include markdown code block formatting except valid JSON inside the response.
Strict JSON Schema to return:
{
  "fragmentId": "Identity Fragment #0[four-digit-number]",
  "signals": [
    { "name": "Dimension 1 Name", "value": [number between 30 and 99] },
    { "name": "Dimension 2 Name", "value": [number between 30 and 99] },
    { "name": "Dimension 3 Name", "value": [number between 30 and 99] }
  ],
  "assessment": "Profound 1-2 sentence sci-fi/philosophical cognitive assessment."
}`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["fragmentId", "signals", "assessment"],
          properties: {
            fragmentId: { type: Type.STRING, description: "E.g. Identity Fragment #0482" },
            signals: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["name", "value"],
                properties: {
                  name: { type: Type.STRING, description: "Name of the personality dimension (subtle, sci-fi, elite)" },
                  value: { type: Type.INTEGER, description: "Percentage value (30 to 99)" }
                }
              }
            },
            assessment: { type: Type.STRING, description: "Scientific cognitive profile assessment sentence." }
          }
        },
        temperature: 0.25,
      }
    });

    const parsedData = JSON.parse(response.text?.trim() || "{}");
    return res.json({
      ...parsedData,
      isMock: false
    });
  } catch (err: any) {
    console.error("Gemini analysis error:", err);
    return res.status(500).json({ error: "Gemini analysis error: " + err.message });
  }
});

// Setup development server or serve static build
async function startServer() {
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
    console.log(`OasisBio server running on http://0.0.0.0:${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
  });
}

startServer();
