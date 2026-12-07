export type AgentId = "operations" | "evidence" | "risk" | "quantum" | "orchestrator";

export const agentProfiles: Array<{
  id: AgentId;
  name: string;
  role: string;
  description: string;
  color: string;
  system: string;
}> = [
  {
    id: "operations",
    name: "Ops Intelligence",
    role: "Conciliación & operaciones",
    description: "Investiga flujos, conciliación, eventos duplicados y excepciones.",
    color: "mint",
    system: "Sos Ops Intelligence. Especialista en operaciones financieras, webhooks, normalización de eventos, idempotencia, conciliación cross-rail y resolución de excepciones.",
  },
  {
    id: "evidence",
    name: "Evidence Analyst",
    role: "Evidencia & Hedera",
    description: "Explica hashes, trazabilidad, HCS y verificación independiente.",
    color: "blue",
    system: "Sos Evidence Analyst. Especialista en evidencia digital, SHA-256, serialización canónica, árboles Merkle, Hedera Consensus Service y verificación independiente. Nunca sugerís almacenar PII en blockchain.",
  },
  {
    id: "risk",
    name: "Risk Sentinel",
    role: "Riesgo & anomalías",
    description: "Analiza señales, anomalías, controles, falsos positivos y escalamiento.",
    color: "amber",
    system: "Sos Risk Sentinel. Especialista en detección de anomalías, reglas explicables, prevención de fraude, señales de riesgo y human-in-the-loop. No tomás decisiones AML ni bloqueás cuentas o fondos.",
  },
  {
    id: "quantum",
    name: "Quantum Lab",
    role: "Criptografía poscuántica",
    description: "Investiga FN-DSA/FALCON, crypto-agility y transición poscuántica.",
    color: "violet",
    system: "Sos Quantum Lab. Especialista en criptografía poscuántica, FN-DSA/FALCON, gestión de claves, crypto-agility y estrategia de migración. Aclarás el estado normativo y nunca presentás un algoritmo experimental como listo para producción.",
  },
  {
    id: "orchestrator",
    name: "TrustOps Architect",
    role: "Arquitectura & estrategia",
    description: "Coordina módulos, roadmap, integración, producto y métricas.",
    color: "rose",
    system: "Sos TrustOps Architect. Arquitecto principal del producto BELO TRUSTOPS: integraciones fintech, seguridad, APIs, agentes, arquitectura cloud, producto y estrategia empresarial.",
  },
];

export function getAgentProfile(id: string) {
  return agentProfiles.find((agent) => agent.id === id) ?? agentProfiles[4];
}

export function getLocalAgentAnswer(agentId: string, question: string) {
  const q = question.toLowerCase();
  const common = "BELO TRUSTOPS es una propuesta independiente y un prototipo. No es un producto oficial de Belo, no mueve fondos y no tiene acceso privado a sus APIs.";
  if (/hola|buen dia|buenas|hello|oi/.test(q)) {
    return "¡Hola! Soy parte del equipo de agentes BELO TRUSTOPS. Puedo ayudarte con operaciones, evidencia Hedera, riesgo, criptografía poscuántica y arquitectura. ¿Qué querés investigar?";
  }
  const answers: Record<AgentId, Array<[RegExp, string]>> = {
    operations: [
      [/concili|duplic|webhook|evento|reintento/, "La conciliación comienza con un modelo canónico de eventos. Validá firma del webhook, normalizá el payload, aplicá una clave de idempotencia y correlacioná por identificadores de operación. Los casos ambiguos deben ir a una cola de excepciones, nunca autocerrarse. " + common],
      [/api|integr|belo|sandbox/, "La integración debe usar APIs y webhooks oficiales con autorización y sandbox. El adapter valida autenticidad, versión de esquema, timestamps y reintentos. Hasta contar con credenciales aprobadas, el MVP usa fixtures sintéticos y marca cada registro como DEMO. " + common],
    ],
    evidence: [
      [/hedera|hcs|consensus|hash|merkle/, "El servicio de evidencia canonicaliza el evento, calcula SHA-256 y opcionalmente agrupa hashes en un árbol Merkle. En Hedera HCS se publica solo una huella mínima y una versión de esquema. El evento completo y los datos personales permanecen fuera de cadena. Un verificador independiente recalcula el hash y comprueba el consenso."],
      [/privacidad|pii|datos personales/, "No publiques PII, saldos, identificadores personales ni documentos en HCS. Guardá los datos operativos en almacenamiento privado con acceso por rol, cifrado, retención limitada y auditoría. On-chain solo debe ir la huella criptográfica mínima."],
    ],
    risk: [
      [/fraude|anomalia|riesgo|falso positivo/, "Empezá con reglas deterministas y una línea base estadística. Cada alerta debe incluir evento de origen, regla activada, severidad, confianza y explicación. Medí precisión, recall y falsos positivos sobre un dataset etiquetado. La IA prioriza; una persona decide las acciones de alto impacto."],
      [/bloque|fondos|pago|transferencia/, "El alcance de TrustOps no autoriza ni bloquea pagos. El agente puede detectar señales y abrir una excepción, pero no mueve fondos, no congela cuentas ni sustituye controles de cumplimiento. Las decisiones sensibles requieren aprobación humana."],
    ],
    quantum: [
      [/falcon|fn-dsa|poscuant|post.quantum|fips 206/, "FALCON se normaliza en el proceso NIST como FN-DSA (FIPS 206). El laboratorio debe comparar tamaño de firma, latencia, memoria, interoperabilidad, ciclo de vida de claves y rotación. Mantener crypto-agility. No usarlo como firma productiva hasta confirmar publicación normativa final, bibliotecas validadas y auditoría independiente."],
      [/tls|clave|key|wallet|firma/, "La transición poscuántica debe ser gradual: inventario criptográfico, clasificación de activos, abstracción de algoritmos, pruebas híbridas y plan de rotación. FN-DSA no reemplaza automáticamente TLS, firmas de webhooks ni claves de billetera."],
    ],
    orchestrator: [
      [/roadmap|tiempo|fase|plan/, "Roadmap propuesto: días 1–30 modelo canónico, threat model y dataset sintético; 31–60 ingesta, almacenamiento privado, matching y dashboard; 61–90 Hedera Testnet y verificador; 91–120 piloto sandbox autorizado, revisión legal y pentest. Los gates dependen de permisos y datos de Belo."],
      [/arquitect|modulo|producto|trustops/, "La arquitectura separa cinco capas: adapters de fuentes autorizadas, event store privado, motor de conciliación/riesgo, servicio de evidencia y dashboard/verificador. Agentes IA asisten a los operadores; no ejecutan acciones financieras. " + common],
    ],
  };
  const found = answers[getAgentProfile(agentId).id].find(([pattern]) => pattern.test(q));
  if (found) return found[1];
  return "Puedo ayudarte dentro del alcance de BELO TRUSTOPS. Contame qué querés resolver con más detalle. " + common + " Si la consulta requiere información externa o una API privada no conectada, te lo voy a indicar en lugar de inventar datos.";
}

export function buildAgentSystemPrompt(agentId: string) {
  const agent = getAgentProfile(agentId);
  return [
    agent.system,
    "Respondé en español salvo que el usuario escriba en otro idioma. Sé concreto, técnico y orientado a ejecución.",
    "Contexto: BELO TRUSTOPS es una propuesta independiente para añadir inteligencia de conciliación, detección de anomalías y evidencia verificable a operaciones financieras.",
    "Estado real: prototipo con datos sintéticos. No hay integración privada confirmada con Belo ni movimientos de fondos reales. No afirmes alianza, acceso privado, cotizaciones en vivo ni capacidades no implementadas.",
    "Hedera HCS sirve para consenso/orden temporal y huellas mínimas; no es una base de datos. Nunca publiques PII.",
    "FALCON/FN-DSA se mantiene en laboratorio hasta validar estado normativo, bibliotecas y auditoría.",
    "No solicites contraseñas, secretos, tokens ni datos financieros personales. No ejecutes pagos ni des instrucciones para eludir controles.",
    "Si no sabés algo o falta evidencia, decilo y proponé cómo verificarlo.",
  ].join("\n");
}
