const capabilities = [
  { title:"Crypto inventory", detail:"Identificar firmas, hashes, certificados y dependencias criptográficas por sistema.", state:"DESIGN" },
  { title:"Algorithm agility", detail:"Abstraer algoritmos, parámetros, versiones y formatos para permitir rotación.", state:"DESIGN" },
  { title:"Interoperability", detail:"Plan de pruebas con vectores oficiales, formatos y bibliotecas independientes.", state:"RESEARCH" },
  { title:"Side-channel review", detail:"Revisar constant-time, manejo de memoria, RNG y exposición de claves.", state:"RESEARCH" },
];
export default function QuantumLabPage() {
  return <div className="page-stack">
    <div className="page-intro"><div><span className="section-overline">POST-QUANTUM SECURITY RESEARCH</span><h1>Quantum Lab</h1><p>Laboratorio de crypto-agility y preparación poscuántica para la infraestructura de confianza.</p></div><span className="network-count">RESEARCH TRACK</span></div>
    <section className="quantum-hero panel"><div><span className="section-overline">FALCON → FN-DSA</span><h2>Prepare today.<br/><em>Migrate safely tomorrow.</em></h2><p>FALCON fue seleccionado por NIST para estandarización como FN-DSA. FIPS 206 continúa en desarrollo; no se debe presentar como estándar final ni usar una implementación preliminar en producción.</p><a href="https://csrc.nist.gov/projects/post-quantum-cryptography" target="_blank" rel="noreferrer">NIST Post-Quantum Cryptography ↗</a></div><div className="quantum-emblem"><span>Q</span><small>CRYPTO<br/>AGILITY</small></div></section>
    <div className="section-heading"><div><span className="section-overline">STANDARD STATUS</span><h2>Signature algorithm landscape</h2></div><span className="data-chip">REVIEWED DEC 2026</span></div>
    <section className="quantum-standards">
      <article className="panel"><span className="quantum-state approved">FINAL STANDARD</span><h3>ML-DSA · FIPS 204</h3><p>Module-lattice digital signatures. A standardized post-quantum signature option.</p></article>
      <article className="panel"><span className="quantum-state approved">FINAL STANDARD</span><h3>SLH-DSA · FIPS 205</h3><p>Stateless hash-based signatures. Useful as a distinct cryptographic design alternative.</p></article>
      <article className="panel"><span className="quantum-state pending">IN DEVELOPMENT</span><h3>FN-DSA · FIPS 206</h3><p>FALCON-derived signature standard. No final standard; parameters and validation path may change.</p></article>
    </section>
    <div className="section-heading"><div><span className="section-overline">RESEARCH WORKSTREAMS</span><h2>Lab workbench</h2></div></div>
    <section className="quantum-workstreams">{capabilities.map((item,i)=><article className="panel objective-card" key={item.title}><div className="objective-number">0{i+1}</div><div className="objective-main"><div className="objective-heading"><h3>{item.title}</h3><span>{item.state}</span></div><p>{item.detail}</p></div></article>)}</section>
    <div className="demo-banner"><span>ⓘ</span><p><strong>Research-only status.</strong> This workspace documents a test plan; it does not generate FALCON signatures or claim FIPS 206 conformance. Production crypto must use approved, validated implementations and independent review.</p></div>
  </div>;
}
