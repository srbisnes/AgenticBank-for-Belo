const milestones = [
  { phase: "01", title: "Event intelligence", description: "Modelo canónico, validación de webhooks, idempotencia y normalización.", progress: 100, state: "SPEC READY" },
  { phase: "02", title: "Reconciliation engine", description: "Matching determinista, excepciones, métricas de precisión y revisión humana.", progress: 55, state: "IN DESIGN" },
  { phase: "03", title: "Verifiable evidence", description: "SHA-256, manifiestos de prueba, verificador y Hedera Testnet adapter.", progress: 35, state: "IN DESIGN" },
  { phase: "04", title: "AI specialist network", description: "Cinco agentes especializados con proveedor IA configurable y fallback local.", progress: 75, state: "PROTOTYPE" },
];
export default function GoalsPage() {
  return <div className="page-stack"><div className="page-intro"><div><span className="section-overline">DELIVERY CONTROL</span><h1>Product objectives</h1><p>Hitos de construcción y validación de BELO TRUSTOPS. Porcentajes orientativos de planificación, no métricas de producción.</p></div><span className="network-count"><i/> 120-DAY PLAN</span></div><div className="objective-list">{milestones.map(m=><article className="panel objective-card" key={m.phase}><div className="objective-number">{m.phase}</div><div className="objective-main"><div className="objective-heading"><h3>{m.title}</h3><span>{m.state}</span></div><p>{m.description}</p><div className="objective-track"><i style={{width:m.progress+"%"}}/></div><small>{m.progress}% planning progress</small></div></article>)}</div><div className="demo-banner"><span>ⓘ</span><p><strong>Delivery transparency.</strong> La integración productiva depende de sandbox, documentación y autorización formal de Belo. No se declaran conexiones que todavía no existen.</p></div></div>;
}
