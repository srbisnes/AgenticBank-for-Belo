# BELO TRUSTOPS
**Inteligencia operativa y evidencia verificable para finanzas**

Propuesta independiente para Belo. No es producto oficial ni implica alianza. Sin acceso privado, custodia o movimiento de fondos reales.

## MVP
- Ingesta segura de APIs/webhooks autorizados: firma, idempotencia y validación.
- Conciliación multirriel: matching, duplicados y excepciones.
- IA asistiva y explicable: clasifica/prioriza; no mueve ni bloquea fondos.
- Evidencia SHA-256 y anclaje opcional en Hedera HCS. Nunca PII on-chain.
- Laboratorio FN-DSA/FALCON: investigación experimental, no firma productiva.

## Arquitectura
Fuentes autorizadas → adapters → event store privado → conciliación/riesgo → evidencia → Hedera HCS → verificador y dashboard.

Usar datos sintéticos hasta obtener sandbox, permisos y credenciales de Belo. No reemplaza KYC/AML ni controles internos.

## Estado real
El repo aún contiene el prototipo anterior AgenticBank, con datos mock y endpoint simulado. No es una integración TrustOps terminada. Migración, pruebas y despliegue siguen pendientes.

## Plan de 120 días
- D1–30: contratos, datos sintéticos, threat model y tests.
- D31–60: ingesta, almacenamiento, matching y dashboard.
- D61–90: Hedera Testnet y verificador independiente.
- D91–120: piloto sandbox autorizado, revisión legal y pentest.

Métricas: precisión de matching, falsos positivos, tiempo de resolución, evidencia verificable, latencia, disponibilidad y coste por 1.000 eventos. Definir metas tras medir baseline.

## Documentación
[Arquitectura](docs/TRUSTOPS_ARCHITECTURE.md) · [Seguridad](docs/SECURITY_THREAT_MODEL.md) · [Roadmap](docs/TRUSTOPS_ROADMAP.md)

**Propuesto por ElCryptoBoy.**