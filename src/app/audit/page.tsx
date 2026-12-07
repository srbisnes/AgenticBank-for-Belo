"use client";
import { useEffect, useState } from "react";

type AuditRecord = { index: number; agent: string; decision: string; timestamp: string; hash: string; prevHash: string };
type EvidenceResult = { proof: { algorithm: string; hash: string; canonicalization: string }; audit: AuditRecord[]; verified: boolean; anchoring: string; disclaimer: string };

export default function AuditPage() {
  const [result,setResult] = useState<EvidenceResult | null>(null);
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState("");
  const [hederaReady,setHederaReady] = useState(false);
  const [googleReady,setGoogleReady] = useState(false);
  const [anchoring,setAnchoring] = useState(false);
  const [anchorResult,setAnchorResult] = useState<{transactionId:string;topicId:string;explorerUrl:string}|null>(null);
  const [anchorError,setAnchorError] = useState("");
  useEffect(()=>{ fetch("/api/health",{cache:"no-store"}).then(r=>r.json()).then(v=>{setHederaReady(Boolean(v.hederaConfigured));setGoogleReady(Boolean(v.googleAuthConfigured));}).catch(()=>{}); },[]);
  async function generate() {
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/evidence/demo",{method:"POST"});
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "No se pudo generar la evidencia");
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error de conexión");
    } finally { setLoading(false); }
  }
  async function anchor() {
    if (!result || anchoring) return;
    setAnchoring(true); setAnchorError(""); setAnchorResult(null);
    try {
      const response=await fetch("/api/evidence/anchor",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hash:result.proof.hash,schemaVersion:"trustops.event.v1"})});
      const data=await response.json();
      if(!response.ok) throw new Error(data.error||"No se pudo anclar");
      setAnchorResult(data);
    } catch(e) { setAnchorError(e instanceof Error?e.message:"Error al conectar con Hedera"); }
    finally { setAnchoring(false); }
  }
  return <div className="page-stack">
    <div className="page-intro"><div><span className="section-overline">VERIFIABLE EVIDENCE NETWORK</span><h1>Evidence Ledger</h1><p>Pruebas criptográficas locales para demostrar integridad y trazabilidad de eventos sintéticos.</p></div><button className="button-primary" onClick={generate} disabled={loading}>{loading?"Generando…":"Generar prueba demo ↗"}</button></div>
    {error && <p className="demo-banner">{error}</p>}
    {!result && <section className="panel"><span className="section-overline">HOW IT WORKS</span><h3>De evento a evidencia verificable</h3><p className="health-note">El servicio serializa un evento de ejemplo, calcula SHA-256 y verifica una cadena local de auditoría. Esta demostración no envía datos a Hedera ni representa una transacción real.</p></section>}
    {result && <>
      <section className="metric-grid">
        <article className="metric-card"><div className="metric-top">PROOF ALGORITHM</div><strong>{result.proof.algorithm}</strong><div className="metric-foot">Canonical event fingerprint</div></article>
        <article className="metric-card"><div className="metric-top">INTEGRITY CHECK</div><strong className="trend-up">{result.verified?"VALID":"INVALID"}</strong><div className="metric-foot">Local hash chain</div></article>
        <article className="metric-card"><div className="metric-top">AUDIT RECORDS</div><strong>{result.audit.length}</strong><div className="metric-foot">Append-only demo trail</div></article>
        <article className="metric-card"><div className="metric-top">HEDERA ANCHOR</div><strong className="metric-unit">{anchorResult?"ANCHORED":"NOT SENT"}</strong><div className="metric-foot">{anchorResult?"Hedera Testnet":"Testnet anchor pending"}</div></article>
      </section>
      <section className="panel"><div className="panel-heading"><div><span className="section-overline">CRYPTOGRAPHIC FINGERPRINT</span><h3>SHA-256 proof</h3></div><span className="status-live"><i/> VERIFIED LOCALLY</span></div><code className="proof-hash">{result.proof.hash}</code><p className="health-note">{result.disclaimer}</p><div className="anchor-controls"><button className="button-primary" onClick={anchor} disabled={!hederaReady||!googleReady||anchoring}>{anchoring?"Submitting to Hedera…":"Anchor to Hedera Testnet ↗"}</button><span className="health-note">{!googleReady?"Google OAuth required":!hederaReady?"Hedera Testnet credentials and topic required":"Testnet anchor available"}</span></div>{anchorError&&<p className="anchor-error">{anchorError}</p>}{anchorResult&&<div className="anchor-success"><strong>Evidence anchored on Hedera Testnet</strong><small>Topic {anchorResult.topicId} · Tx {anchorResult.transactionId}</small><a href={anchorResult.explorerUrl} target="_blank" rel="noreferrer">Open HashScan ↗</a></div>}</section>
      <section className="panel"><div className="panel-heading"><div><span className="section-overline">AUDIT TRAIL</span><h3>Decision history</h3></div></div><div className="audit-timeline">{result.audit.map(row=><article key={row.index}><span className="timeline-dot"/><div><strong>{row.agent}</strong><p>{row.decision}</p><small>{new Date(row.timestamp).toLocaleString("es-AR")}</small><code>{row.hash}</code></div></article>)}</div></section>
    </>}
  </div>;
}
