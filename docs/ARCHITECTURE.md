# Arquitectura vigente

La arquitectura objetivo es **BELO TRUSTOPS**, no banca agéntica con ejecución autónoma.

Consultar [docs/TRUSTOPS_ARCHITECTURE.md](TRUSTOPS_ARCHITECTURE.md) para el diseño completo y [docs/SECURITY_THREAT_MODEL.md](SECURITY_THREAT_MODEL.md) para amenazas y controles.

## Estado
El código actual sigue siendo el prototipo AgenticBank: frontend Next.js, datos mock, endpoint `/api/belo/execute` simulado y recibos SHA-256 locales. No hay conexión autorizada con APIs de Belo, Hedera HCS ni FN-DSA/FALCON.

## Regla de implementación
Migrar por etapas: contratos y fixtures → ingesta segura → conciliación → evidencia verificable → Hedera Testnet → piloto sandbox autorizado. No activar ejecución financiera, custodia ni decisiones autónomas de riesgo.

Los documentos describen el diseño objetivo; no certifican que esté implementado ni auditado.
