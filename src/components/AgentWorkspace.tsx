"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { agentProfiles, type AgentId } from "@/lib/agent-knowledge";

type Message = { role: "user" | "assistant"; content: string; mode?: string };
const suggestions: Record<AgentId, string[]> = {
  operations: ["¿Cómo diseñamos una conciliación multirriel?", "¿Cómo prevenimos webhooks duplicados?", "¿Qué métricas debe tener la cola de excepciones?"],
  evidence: ["¿Cómo anclamos evidencia en Hedera HCS?", "¿Qué datos nunca deben ir on-chain?", "Explicame el verificador independiente."],
  risk: ["¿Cómo detectar anomalías sin falsos positivos?", "¿Qué controles debe tener el motor de riesgo?", "¿Qué acciones requieren aprobación humana?"],
  quantum: ["¿Qué lugar ocupa FN-DSA/FALCON?", "¿Cómo planificar crypto-agility?", "¿Qué benchmarks debe ejecutar Quantum Lab?"],
  orchestrator: ["Diseñá el MVP técnico de 120 días.", "¿Cómo se integra con una fintech sin custodiar fondos?", "¿Qué KPIs presentarías a dirección?"],
};

export function AgentWorkspace({ initialAgent = "orchestrator" }: { initialAgent?: AgentId }) {
  const [active, setActive] = useState<AgentId>(initialAgent);
  const [threads, setThreads] = useState<Record<string, Message[]>>({});
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [provider, setProvider] = useState<"loading" | "groq" | "gemini" | "local">("loading");
  useEffect(() => {
    let mounted = true;
    fetch("/api/agents", { cache: "no-store" })
      .then((response) => response.json())
      .then((data) => {
        if (!mounted) return;
        setProvider(data.provider === "groq" || data.provider === "gemini" ? data.provider : "local");
      })
      .catch(() => { if (mounted) setProvider("local"); });
    return () => { mounted = false; };
  }, []);
  const current = useMemo(() => agentProfiles.find((agent) => agent.id === active)!, [active]);
  const messages = threads[active] || [
    { role: "assistant" as const, content: "Hola. Soy " + current.name + ". " + current.description + " ¿Qué querés analizar?" },
  ];

  async function send(text?: string) {
    const question = (text ?? input).trim();
    if (!question || loading) return;
    const history = threads[active] || [];
    const next = [...history, { role: "user" as const, content: question }];
    setThreads((prev) => ({ ...prev, [active]: next }));
    setInput("");
    setLoading(true);
    try {
      const response = await fetch("/api/agents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ agentId: active, message: question, history }),
      });
      const data = await response.json();
      const reply = response.ok ? data.content : (data.error || "No se pudo obtener respuesta.");
      setThreads((prev) => ({
        ...prev,
        [active]: [...next, { role: "assistant", content: reply, mode: data.mode }],
      }));
    } catch {
      setThreads((prev) => ({
        ...prev,
        [active]: [...next, { role: "assistant", content: "No se pudo conectar con el servicio. Probá nuevamente." }],
      }));
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send();
  }

  return (
    <div className="agent-workspace">
      <div className="agent-roster">
        {agentProfiles.map((agent) => (
          <button key={agent.id} className={"agent-tile " + (active === agent.id ? "selected " : "") + "tone-" + agent.color} onClick={() => setActive(agent.id)}>
            <span className="agent-orb">{agent.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</span>
            <span className="agent-tile-copy"><strong>{agent.name}</strong><small>{agent.role}</small></span>
            <span className="agent-status" />
          </button>
        ))}
      </div>
      <section className="agent-chat">
        <header className="agent-chat-head">
          <div className={"agent-orb large tone-" + current.color}>{current.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</div>
          <div><strong>{current.name}</strong><p>{current.description}</p></div>
          <span className="ai-mode-pill">{provider === "loading" ? "CONNECTING" : provider === "local" ? "LOCAL KNOWLEDGE" : "GENERATIVE AI · " + provider.toUpperCase()}</span>
        </header>
        <div className="agent-messages" aria-live="polite">
          {messages.map((message, index) => (
            <article key={index} className={"chat-message " + message.role}>
              <span className="message-author">{message.role === "user" ? "VOS" : current.name}</span>
              <p>{message.content}</p>
              {message.mode && <small>{message.mode === "ai" ? "Generado por IA" : "Base de conocimiento local"}</small>}
            </article>
          ))}
          {loading && <div className="typing-indicator"><i /><i /><i /> <span>{current.name} está analizando</span></div>}
        </div>
        <div className="agent-composer">
          <div className="suggestion-row">
            {suggestions[active].map((item) => <button key={item} onClick={() => void send(item)} disabled={loading}>{item}</button>)}
          </div>
          <form onSubmit={onSubmit}>
            <input value={input} onChange={(event) => setInput(event.target.value)} maxLength={4000} placeholder={"Preguntale a " + current.name + " sobre TrustOps…"} aria-label="Tu consulta" />
            <button className="send-button" type="submit" disabled={loading || !input.trim()} aria-label="Enviar consulta">↑</button>
          </form>
          <small>Las respuestas son informativas. No se ejecutan pagos ni acciones sobre cuentas.</small>
        </div>
      </section>
    </div>
  );
}
