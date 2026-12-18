import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { "User-Agent": "aistudio-build" } },
});

const HISTORIAN_RESPONSE_SCHEMA = {
  type: "object",
  properties: {
    title: { type: "string" },
    modeLabel: { type: "string" },
    executiveSummary: { type: "string" },
    verifiedFacts: {
      type: "array",
      items: {
        type: "object",
        properties: {
          statement: { type: "string" },
          citation: { type: "string" },
        },
        required: ["statement", "citation"],
      },
    },
    disputedInterpretations: {
      type: "array",
      items: {
        type: "object",
        properties: {
          debateTopic: { type: "string" },
          perspectives: { type: "string" },
          citation: { type: "string" },
        },
        required: ["debateTopic", "perspectives", "citation"],
      },
    },
    historicalUncertainties: {
      type: "array",
      items: { type: "string" },
    },
    timelineMarkers: {
      type: "array",
      items: {
        type: "object",
        properties: {
          dateLabel: { type: "string" },
          event: { type: "string" },
        },
        required: ["dateLabel", "event"],
      },
    },
    practicalApplication: { type: "string" },
    sources: {
      type: "array",
      items: {
        type: "object",
        properties: {
          reference: { type: "string" },
          sourceType: { type: "string" },
        },
        required: ["reference", "sourceType"],
      },
    },
  },
  required: [
    "title",
    "modeLabel",
    "executiveSummary",
    "verifiedFacts",
    "disputedInterpretations",
    "historicalUncertainties",
    "timelineMarkers",
    "practicalApplication",
    "sources",
  ],
};

const EVALUATION_SCHEMA = {
  type: "object",
  properties: {
    readinessLevel: { type: "string" },
    scorePercent: { type: "integer" },
    strengths: {
      type: "array",
      items: { type: "string" },
    },
    improvements: {
      type: "array",
      items: { type: "string" },
    },
    archivalGuidance: { type: "string" },
  },
  required: [
    "readinessLevel",
    "scorePercent",
    "strengths",
    "improvements",
    "archivalGuidance",
  ],
};

function getErrorStatusAndMessage(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes("API_KEY_INVALID") || raw.includes("400")) {
    return { status: 400, message: "Invalid Gemini API key. Check Settings > Secrets." };
  }
  if (raw.includes("PERMISSION_DENIED") || raw.includes("403")) {
    return { status: 403, message: "Gemini API permission denied. Verify key in Settings > Secrets." };
  }
  if (raw.includes("RESOURCE_EXHAUSTED") || raw.includes("429")) {
    return { status: 429, message: "Gemini API quota exceeded. Please try again shortly." };
  }
  return { status: 500, message: raw || "Unexpected error while consulting the AI Historian." };
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: "2mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, platform: "History Job & Practice Pro" });
  });

  app.post("/api/ai/historian", async (req, res) => {
    try {
      const { query, mode, language, context } = req.body ?? {};
      if (!query || typeof query !== "string" || !query.trim()) {
        res.status(400).json({ error: "Please enter a historical question, topic, or source excerpt." });
        return;
      }
      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({ error: "GEMINI_API_KEY is not configured in Settings > Secrets." });
        return;
      }

      const modeDescriptions: Record<string, string> = {
        explain: "Explain a historical event, civilization, or primary source with rigorous historiography.",
        compare: "Compare two or more historical periods, regions, or governance systems analytically.",
        timeline: "Construct a verified chronological timeline with turning points and causal links.",
        document: "Analyze and translate historical source text, evaluating provenance, bias, and corroboration.",
        exam: "Generate university-grade history examination questions with model grading rubrics.",
        interview: "Prepare realistic interview questions and model historical reasoning answers for heritage/museum/archival careers.",
      };

      const selectedMode = typeof mode === "string" && modeDescriptions[mode] ? mode : "explain";
      const targetLang = typeof language === "string" ? language : "English";

      const systemInstruction = [
        "You are the AI History Assistant for History Job & Practice Pro (founded by Nayituriki Emmanuel).",
        "Respond in the requested language: " + targetLang + ".",
        "CRITICAL EPISTEMIC RULES:",
        "1. Strictly separate Verified Consensus Facts (with specific primary/scholarly citations) from Disputed Historiographical Interpretations and Historical Uncertainties or evidentiary gaps.",
        "2. Never fabricate citations, manuscript shelfmarks, or historical events. When dates or attributions are uncertain or contested, explicitly place them in historicalUncertainties or disputedInterpretations.",
        "3. Connect historical knowledge to practical research, archival, archaeological, museum, or heritage career skills where relevant.",
        "4. Mode focus: " + modeDescriptions[selectedMode],
      ].join("\n");

      const promptText = context
        ? `Context:\n${String(context).slice(0, 2000)}\n\nUser Request:\n${query.trim().slice(0, 3000)}`
        : query.trim().slice(0, 3500);

      const interaction = await ai.interactions.create({
        model: "gemini-4-hydrogen",
        input: promptText,
        system_instruction: systemInstruction,
        store: false,
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: HISTORIAN_RESPONSE_SCHEMA,
        },
      });

      const raw = interaction.output_text?.trim();
      if (!raw) {
        res.status(502).json({ error: "Empty response returned by AI Historian." });
        return;
      }

      const parsed = JSON.parse(raw);
      res.json(parsed);
    } catch (err) {
      const { status, message } = getErrorStatusAndMessage(err);
      res.status(status).json({ error: message });
    }
  });

  app.post("/api/ai/evaluate-practice", async (req, res) => {
    try {
      const { scenarioTitle, rubricCriteria, submission, roleContext } = req.body ?? {};
      if (!submission || typeof submission !== "string" || submission.trim().length < 15) {
        res.status(400).json({ error: "Please provide a fuller response (at least 15 characters) for evaluation." });
        return;
      }
      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({ error: "GEMINI_API_KEY is not configured in Settings > Secrets." });
        return;
      }

      const systemInstruction = [
        "You are a Senior Museum Curator, Chief Archivist, and Field Archaeologist evaluating a practical training submission.",
        "Assess strictly against the provided rubric criteria. Distinguish educational simulation practice from formal legal/institutional accreditation.",
        "Return constructive, specific professional feedback.",
      ].join("\n");

      const prompt = [
        `Scenario: ${String(scenarioTitle || "Historical Practice Exercise")}`,
        `Target Career Role: ${String(roleContext || "Practicing Historian")}`,
        `Evaluation Criteria: ${Array.isArray(rubricCriteria) ? rubricCriteria.join("; ") : String(rubricCriteria || "")}`,
        `Trainee Submission:\n${submission.trim().slice(0, 3500)}`,
      ].join("\n\n");

      const interaction = await ai.interactions.create({
        model: "gemini-4-hydrogen",
        input: prompt,
        system_instruction: systemInstruction,
        store: false,
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: EVALUATION_SCHEMA,
        },
      });

      const raw = interaction.output_text?.trim();
      if (!raw) {
        res.status(502).json({ error: "No evaluation output returned." });
        return;
      }
      res.json(JSON.parse(raw));
    } catch (err) {
      const { status, message } = getErrorStatusAndMessage(err);
      res.status(status).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("/{*path}", (_req, res) => {
      const indexHtml = path.join(distDir, "index.html");
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send("Build artifacts not found. Run npm run build first.");
      }
    });
  }

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`History Job & Practice Pro server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
