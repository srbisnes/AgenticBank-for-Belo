import { NextResponse } from "next/server";
import { agentProfiles } from "@/lib/agent-knowledge";
import { isGoogleAuthConfigured } from "@/lib/session";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    product: "BELO TRUSTOPS",
    agents: agentProfiles.length,
    googleAuthConfigured: isGoogleAuthConfigured(),
    aiProviderConfigured: Boolean(process.env.GROQ_API_KEY),
    integrations: {
      belo: "not-connected",
      hedera: "not-connected",
      fnDsaLab: "research-only",
    },
    timestamp: new Date().toISOString(),
  }, { headers: { "Cache-Control": "no-store" } });
}
