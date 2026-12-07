"use client";
import Link from "next/link";
import { useState } from "react";

const chartData = {
  "7D": [42,62,48,78,68,90,74],
  "30D": [32,52,44,72,60,88,76],
  "90D": [36,58,48,76,66,92,81],
};
const events = [
  ["↗","Cross-rail settlement matched","PIX → USDC · Reference TX-9081","2 min ago","Verified","green"],
  ["⌁","Evidence fingerprint generated","SHA-256 · Batch EV-2408","18 min ago","Demo proof","blue"],
  ["△","Unusual event pattern detected","Velocity deviation · Case EX-014","34 min ago","Review","amber"],
];
const specialists = [
  ["OP","Ops Intelligence","Reconciliation","mint"],
  ["EV","Evidence Analyst","Hedera & proofs","blue"],
  ["RS","Risk Sentinel","Anomaly detection","amber"],
  ["QL","Quantum Lab","FN-DSA research","violet"],
];

export function Dashboard() {
  const [period,setPeriod] = useState<"7D"|"30D"|"90D">("30D");
  const [expanded,setExpanded] = useState(false);
  const bars = chartData[period];
  return <div className="page-stack dashboard-page">
    <section className="hero-panel">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-line"/> FINANCIAL OPERATIONS INTELLIGENCE</div>
        <h1>See the signal.<br/><em>Trust the evidence.</em></h1>
        <p>Una nueva capa de inteligencia para operaciones financieras: conciliación, riesgo y evidencia verificable en un solo lugar.</p>
        <div className="hero-actions"><Link className="button-primary" href="/agents">Explorar agentes <span>↗</span></Link><Link className="button-secondary" href="/audit">Ver Evidence Ledger</Link></div>
      </div>
      <div className="hero-visual" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/><div className="core-node"><span>BT</span><small>TRUST<br/>LAYER</small></div><span className="orbit-node node-a">AI</span><span className="orbit-node node-b">H</span><span className="orbit-node node-c">↗</span><span className="orbit-node node-d">✓</span><div className="visual-caption">INTELLIGENCE IN MOTION <span>● DEMO</span></div></div>
      <div className="hero-foot"><span><i/> SYSTEMS NOMINAL</span><span>DEMO DATA · LAST SYNC JUST NOW</span></div>
    </section>
    <div className="section-heading"><div><span className="section-overline">OPERATIONAL SNAPSHOT</span><h2>Platform overview</h2></div><span className="data-chip">SYNTHETIC DATASET <i/></span></div>
    <section className="metric-grid">
      <article className="metric-card"><div className="metric-top"><span>EVENTS PROCESSED</span><span className="metric-icon">⌁</span></div><strong>24,891</strong><div className="metric-foot"><span className="trend-up">↗ 12.8%</span><span>vs. previous period</span></div><div className="metric-spark">{[32,45,39,62,54,78,68,92].map((h,i)=><span key={i} style={{height:h+"%"}}/>)}</div></article>
      <article className="metric-card"><div className="metric-top"><span>MATCH RATE</span><span className="metric-icon">◎</span></div><strong>98.42<span className="metric-unit">%</span></strong><div className="metric-foot"><span className="trend-up">↗ 0.6%</span><span>matching precision</span></div><div className="metric-progress"><i style={{width:"98.42%"}}/></div></article>
      <article className="metric-card"><div className="metric-top"><span>OPEN EXCEPTIONS</span><span className="metric-icon amber">△</span></div><strong>14</strong><div className="metric-foot"><span className="trend-warn">3 high priority</span><span>awaiting review</span></div><div className="exception-dots">{Array.from({length:14},(_,i)=><i key={i}/>)}</div></article>
      <article className="metric-card"><div className="metric-top"><span>VERIFIABLE EVIDENCE</span><span className="metric-icon blue">◇</span></div><strong>8,204</strong><div className="metric-foot"><span className="trend-up">99.97% integrity</span><span>proofs generated</span></div><div className="metric-progress blue-progress"><i style={{width:"99.97%"}}/></div></article>
    </section>
    <section className="content-grid">
      <article className="panel chart-panel"><div className="panel-heading"><div><span className="section-overline">FLOW ANALYTICS</span><h3>Event volume</h3></div><div className="period-switch">{(["7D","30D","90D"] as const).map(p=><button key={p} onClick={()=>setPeriod(p)} className={period===p?"active":""}>{p}</button>)}</div></div><div className="chart-legend"><span><i className="legend-in"/> Inbound events</span><span><i className="legend-out"/> Outbound events</span></div><div className="bar-chart">{bars.map((v,i)=><div className="bar-column" key={i}><div className="bar-pair"><span className="bar inbound" style={{height:v+"%"}}/><span className="bar outbound" style={{height:(v*.52)+"%"}}/></div><small>{period==="7D"?["L","M","X","J","V","S","D"][i]:period==="30D"?["01","05","10","15","20","25","30"][i]:["S1","S2","S3","S4","S5","S6","S7"][i]}</small></div>)}</div><div className="chart-foot"><span>Illustrative transaction activity</span><span>Period: {period}</span></div></article>
      <article className="panel health-panel"><div className="panel-heading"><div><span className="section-overline">NETWORK STATUS</span><h3>Trust infrastructure</h3></div><span className="status-live"><i/> NOMINAL</span></div><div className="health-list"><div><span className="health-symbol">◈</span><span><strong>Event adapters</strong><small>API/webhook integration</small></span><b className="health-pending">PLANNED</b></div><div><span className="health-symbol blue">⌁</span><span><strong>Evidence engine</strong><small>SHA-256 local verification</small></span><b className="health-pending">LOCAL DEMO</b></div><div><span className="health-symbol violet">⬡</span><span><strong>AI agent network</strong><small>5 specialist profiles</small></span><b className="health-ok">LOCAL READY</b></div><div><span className="health-symbol amber">H</span><span><strong>Hedera adapter</strong><small>Testnet connection</small></span><b className="health-pending">PLANNED</b></div></div><p className="health-note">Los estados READY corresponden a módulos de demostración; no representan conectividad productiva con Belo ni Hedera.</p></article>
    </section>
    <section className="content-grid lower-grid">
      <article className="panel activity-panel"><div className="panel-heading"><div><span className="section-overline">OPERATIONS FEED</span><h3>Recent activity</h3></div><button className="text-button" onClick={()=>setExpanded(!expanded)}>{expanded?"Show less":"View all"} ↗</button></div><div className="activity-list">{(expanded?[...events,...events]:events).map((e,i)=><div className="activity-row" key={e[1]+i}><span className={"activity-icon "+e[5]}>{e[0]}</span><span className="activity-copy"><strong>{e[1]}</strong><small>{e[2]}</small></span><span className={"activity-status "+e[5]}>{e[4]}</span><time>{e[3]}</time></div>)}</div></article>
      <article className="panel agents-preview"><div className="panel-heading"><div><span className="section-overline">SPECIALIST INTELLIGENCE</span><h3>Agent network</h3></div><Link className="text-button" href="/agents">Open network ↗</Link></div><div className="agent-preview-grid">{specialists.map(a=><Link href="/agents" key={a[0]} className="mini-agent"><span className={"mini-agent-icon "+a[3]}>{a[0]}</span><span><strong>{a[1]}</strong><small>{a[2]}</small></span><i/></Link>)}</div><Link className="agent-cta" href="/agents">Talk to your AI specialists <span>→</span></Link></article>
    </section>
    <div className="demo-banner"><span>ⓘ</span><p><strong>Transparent demo environment.</strong> Todos los datos, métricas y eventos visibles son sintéticos. Las integraciones con APIs de Belo y Hedera Testnet se habilitan únicamente con credenciales y autorización.</p></div>
  </div>;
}
