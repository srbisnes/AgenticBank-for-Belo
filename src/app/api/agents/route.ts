import { NextRequest, NextResponse } from "next/server";
import { buildAgentSystemPrompt, getAgentProfile, getLocalAgentAnswer, type AgentId } from "@/lib/agent-knowledge";
import { isGoogleAuthConfigured, readSession, SESSION_COOKIE } from "@/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const windows = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 18;

function allowRequest(key: string) {
  const now = Date.now();
  const current = windows.get(key);
  if (!current || current.resetAt <= now) {
    windows.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (current.count >= MAX_REQUESTS) return false;
  current.count += 1;
  return true;
}

function cleanHistory(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value.slice(-8).flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const row = item as { role?: unknown; content?: unknown };
    if ((row.role !== "user" && row.role !== "assistant") || typeof row.content !== "string") return [];
    return [{ role: row.role, content: row.content.slice(0, 1200) }];
  });
}

export async function GET() {
  return NextResponse.json({
    service: "BELO TRUSTOPS Agent Network",
    agents: 5,
    providerConfigured: Boolean(process.env.GROQ_API_KEY || process.env.GEMINI_API_KEY),
    provider: process.env.GROQ_API_KEY ? "groq" : process.env.GEMINI_API_KEY ? "gemini" : "local-knowledge",
    mode: process.env.GROQ_API_KEY || process.env.GEMINI_API_KEY ? "ai-provider" : "local-knowledge",
  }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allowRequest(ip)) {
    return NextResponse.json({ error: "Límite alcanzado. Esperá un minuto y volvé a intentar." }, { status: 429 });
  }

  if (isGoogleAuthConfigured()) {
    const user = await readSession(request.cookies.get(SESSION_COOKIE)?.value);
    if (!user) return NextResponse.json({ error: "Iniciá sesión con Google para consultar a los agentes." }, { status: 401 });
  } else if (process.env.DEMO_MODE === "false") {
    return NextResponse.json({ error: "La plataforma requiere autenticación. Configurá Google OAuth." }, { status: 503 });
  }

  try {
    const body = await request.json() as { agentId?: unknown; message?: unknown; history?: unknown };
    const agentId = typeof body.agentId === "string" ? body.agentId : "orchestrator";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (!message) return NextResponse.json({ error: "Escribí una consulta." }, { status: 400 });
    if (message.length > 4000) return NextResponse.json({ error: "La consulta supera el límite de 4.000 caracteres." }, { status: 413 });

    const agent = getAgentProfile(agentId);
    const history = cleanHistory(body.history);
    const apiKey = process.env.GROQ_API_KEY;

    if (apiKey) {
      try {
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + apiKey,
          },
          body: JSON.stringify({
            model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
            messages: [
              { role: "system", content: buildAgentSystemPrompt(agent.id) },
              ...history,
              { role: "user", content: message },
            ],
            temperature: 0.35,
            max_tokens: 750,
          }),
          cache: "no-store",
          signal: AbortSignal.timeout(22000),
        });
        if (response.ok) {
          const data = await response.json() as { choices?: Array<{ message?: { content?: string } }> };
          const content = data.choices?.[0]?.message?.content;
          if (typeof content === "string" && content.trim()) {
            return NextResponse.json({
              agent: { id: agent.id, name: agent.name },
              content: content.trim(),
              mode: "ai",
              timestamp: new Date().toISOString(),
            }, { headers: { "Cache-Control": "no-store" } });
          }
        }
      } catch {
        // Safe local knowledge fallback; never return provider secrets or raw errors.
      }
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      try {
        const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
        const contents = [
          ...history,
          { role: "user", content: message },
        ].map((item) => ({
          role: item.role === "assistant" ? "model" : "user",
          parts: [{ text: item.content }],
        }));
        const response = await fetch(
          "https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent",
          {
            method: "POST",
            headers: { "Content-Type": "application/json", "x-goog-api-key": geminiKey },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: buildAgentSystemPrompt(agent.id) }] },
              contents,
              generationConfig: { temperature: 0.35, maxOutputTokens: 750 },
            }),
            cache: "no-store",
            signal: AbortSignal.timeout(22000),
          }
        );
        if (response.ok) {
          const data = await response.json() as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> };
          const content = data.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("").trim();
          if (content) {
            return NextResponse.json({
              agent: { id: agent.id, name: agent.name },
              content,
              mode: "ai",
              provider: "gemini",
              timestamp: new Date().toISOString(),
            }, { headers: { "Cache-Control": "no-store" } });
          }
        }
      } catch {
        // Fall through to the local knowledge base.
      }
    }

    return NextResponse.json({
      agent: { id: agent.id, name: agent.name },
      content: getLocalAgentAnswer(agent.id as AgentId, message),
      mode: "knowledge-base",
      timestamp: new Date().toISOString(),
    }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "No se pudo procesar la consulta." }, { status: 400 });
  }
}
