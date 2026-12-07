import { describe, expect, it } from "vitest";
import { agentProfiles, buildAgentSystemPrompt, getAgentProfile, getLocalAgentAnswer } from "./agent-knowledge";

describe("agent knowledge", () => {
  it("exposes five specialist agents with unique identifiers", () => {
    expect(agentProfiles).toHaveLength(5);
    expect(new Set(agentProfiles.map((agent) => agent.id)).size).toBe(5);
  });

  it("returns the requested specialist and falls back to architect", () => {
    expect(getAgentProfile("quantum").name).toBe("Quantum Lab");
    expect(getAgentProfile("unknown").id).toBe("orchestrator");
  });

  it("keeps Hedera answers privacy preserving", () => {
    const answer = getLocalAgentAnswer("evidence", "¿Cómo uso Hedera HCS y los hashes?");
    expect(answer).toContain("SHA-256");
    expect(answer).toContain("datos personales");
  });

  it("does not authorize autonomous fund blocking", () => {
    const answer = getLocalAgentAnswer("risk", "¿Podés bloquear los fondos?");
    expect(answer).toContain("no mueve fondos");
  });

  it("includes honest product status in every system prompt", () => {
    const prompt = buildAgentSystemPrompt("operations");
    expect(prompt).toContain("prototipo con datos sintéticos");
    expect(prompt).toContain("No afirmes alianza");
  });
});
