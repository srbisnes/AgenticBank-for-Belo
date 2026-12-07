import { AgentWorkspace } from "@/components/AgentWorkspace";
export default function CopilotPage() {
  return <div className="page-stack"><div className="page-intro"><div><span className="section-overline">CONVERSATIONAL INTELLIGENCE</span><h1>AI Copilot</h1><p>Consultá arquitectura, operaciones, evidencia, riesgo y criptografía con agentes especializados.</p></div><span className="network-count"><i/> MULTI-AGENT READY</span></div><AgentWorkspace initialAgent="orchestrator"/></div>;
}
