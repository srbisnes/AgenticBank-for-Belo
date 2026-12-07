import { NextResponse } from "next/server";
import { agentProfiles } from "@/lib/agent-knowledge";
import { isGoogleAuthConfigured } from "@/lib/session";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    product: "BELO TRUSTOPS",
    agents: agentProfiles.length,
    googleAuthConfigured: isGoogleAuthConfigured(),
    aiProviderConfigured: Boolean(process.env.GROQ_API_KEY || process.env.GEMINI_API_KEY),
    hederaConfigured: Boolean(process.env.HEDERA_ACCOUNT_ID && process.env.HEDERA_PRIVATE_KEY && process.env.HEDERA_TOPIC_ID && process.env.HEDERA_NETWORK === "testnet" && Boolean(process.env.TRUSTOPS_ADMIN_EMAILS?.trim())),
    integrations: {
      belo: "not-connected",
      hedera: process.env.HEDERA_NETWORK === "testnet" && process.env.HEDERA_TOPIC_ID && process.env.TRUSTOPS_ADMIN_EMAILS?.trim() ? "testnet-configured" : "not-connected",
      fnDsaLab: "research-only",
    },
    timestamp: new Date().toISOString(),
  }, { headers: { "Cache-Control": "no-store" } });
}
