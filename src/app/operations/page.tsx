"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { LedgerEvent, ReconciliationResult } from "@/lib/reconciliation";

type ApiResult = { events: LedgerEvent[]; reconciliation: ReconciliationResult; source: string; disclaimer: string };

export default function OperationsPage() {
  const [data,setData] = useState<ApiResult | null>(null);
  const [filter,setFilter] = useState<"all"|"matched"|"exceptions">("all");
  const [query,setQuery] = useState("");
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState("");
  const refresh = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/operations",{cache:"no-store"});
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "No se pudo cargar la operación");
      setData(payload);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error de conexión");
    } finally { setLoading(false); }
  },[]);
  useEffect(() => {
    let mounted = true;
    fetch("/api/operations", { cache: "no-store" })
      .then(async (response) => {
        const payload = await response.json();
        if (!response.ok) throw new Error(payload.error || "No se pudo cargar la operación");
        if (mounted) setData(payload);
      })
      .catch((e: unknown) => {
        if (mounted) setError(e instanceof Error ? e.message : "Error de conexión");
      })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, []);

  const matchedIds = useMemo(()=>new Set(data?.reconciliation.matchedPairs.flatMap((pair)=>pair.eventIds)||[]),[data]);
  const exceptionIds = useMemo(()=>new Set(data?.reconciliation.exceptions.flatMap((item)=>item.eventIds)||[]),[data]);
  const rows = useMemo(()=>{
    if (!data) return [];
    return data.events.filter((event)=>{
      const isMatched=matchedIds.has(event.eventId);
      const isException=exceptionIds.has(event.eventId);
      const statusOk=filter==="all"||(filter==="matched"&&isMatched)||(filter==="exceptions"&&isException);
      const q=query.toLowerCase();
      const queryOk=!q||[event.eventId,event.source,event.externalRef,event.operationId,event.rail,event.currency].join(" ").toLowerCase().includes(q);
      return statusOk&&queryOk;
    });
  },[data,filter,query,matchedIds,exceptionIds]);

  return <div className="page-stack">
    <div className="page-intro"><div><span className="section-overline">CROSS-RAIL EVENT INTELLIGENCE</span><h1>Reconciliation center</h1><p>Correlación determinista de eventos, detección de discrepancias y cola de excepciones para revisión operativa.</p></div><button className="button-primary" onClick={refresh} disabled={loading}>{loading?"Analizando…":"Re-run reconciliation ↻"}</button></div>
    {error&&<div className="demo-banner"><span>!</span><p>{error}</p></div>}
    {data&&<>
      <div className="operations-meta"><span className="data-chip">{data.source==="synthetic"?"SYNTHETIC FIXTURES":"PRIVATE EVENT STORE"} <i/></span><span>{data.disclaimer}</span></div>
      <section className="metric-grid">
        <article className="metric-card"><div className="metric-top">EVENTS REVIEWED</div><strong>{data.reconciliation.totalEvents}</strong><div className="metric-foot">Unique: {data.reconciliation.uniqueEvents}</div></article>
        <article className="metric-card"><div className="metric-top">MATCHED PAIRS</div><strong>{data.reconciliation.matchedPairs.length}</strong><div className="metric-foot"><span className="trend-up">{(data.reconciliation.matchedPairs.length*2)} events correlated</span></div></article>
        <article className="metric-card"><div className="metric-top">EXCEPTIONS</div><strong>{data.reconciliation.exceptions.length}</strong><div className="metric-foot"><span className="trend-warn">Human review queue</span></div></article>
        <article className="metric-card"><div className="metric-top">MATCH RATE</div><strong>{data.reconciliation.matchRate.toFixed(2)}<span className="metric-unit">%</span></strong><div className="metric-foot">Synthetic baseline only</div></article>
      </section>
      <section className="panel operations-panel">
        <div className="panel-heading"><div><span className="section-overline">EVENT EXPLORER</span><h3>Ledger events</h3></div><div className="period-switch">{(["all","matched","exceptions"] as const).map(v=><button key={v} onClick={()=>setFilter(v)} className={filter===v?"active":""}>{v==="all"?"All":v==="matched"?"Matched":"Exceptions"}</button>)}</div></div>
        <div className="operations-toolbar"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search event, reference, rail…" aria-label="Search ledger events"/><span>{rows.length} records</span></div>
        <div className="table-scroll"><table className="operations-table"><thead><tr><th>EVENT</th><th>SOURCE / RAIL</th><th>REFERENCE</th><th>AMOUNT</th><th>TIME</th><th>RESULT</th></tr></thead><tbody>{rows.map(event=>{
          const isMatched=matchedIds.has(event.eventId);
          const isException=exceptionIds.has(event.eventId);
          const result=isMatched?"MATCHED":isException?"EXCEPTION":"PENDING";
          return <tr key={event.eventId+"-"+event.source}><td><strong>{event.eventId}</strong><small>{event.operationId}</small></td><td>{event.source}<small>{event.rail} · {event.direction}</small></td><td>{event.externalRef||"—"}</td><td className="amount-cell">{event.currency} {event.amount.toLocaleString("en-US",{maximumFractionDigits:2})}</td><td>{new Date(event.occurredAt).toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit"})}</td><td><span className={"table-status "+(isMatched?"matched":isException?"exception":"pending")}>{result}</span></td></tr>;
        })}</tbody></table></div>
      </section>
      <section className="panel"><div className="panel-heading"><div><span className="section-overline">EXCEPTION MANAGEMENT</span><h3>Human review queue</h3></div><span className="status-live"><i/> {data.reconciliation.exceptions.length} OPEN</span></div>
        {data.reconciliation.exceptions.length===0?<p className="health-note">No exceptions in this dataset.</p>:<div className="exception-list">{data.reconciliation.exceptions.map(item=><article key={item.id}><span className={"exception-severity "+item.severity}>{item.severity.toUpperCase()}</span><div><strong>{item.type.replaceAll("_"," ")}</strong><p>{item.message}</p><small>Ref: {item.reference} · Events: {item.eventIds.join(", ")||"unknown"}</small></div><span className="review-tag">REVIEW</span></article>)}</div>}
      </section>
    </>}
  </div>;
}
