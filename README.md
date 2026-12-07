# BELO TRUSTOPS
**Inteligencia operativa y evidencia verificable para finanzas**

Propuesta independiente para Belo. No es producto oficial ni implica alianza. No custodia ni mueve fondos reales.

## Plataforma
- Dashboard interactivo con métricas y gráficos sintéticos.
- 5 agentes especialistas: operaciones, evidencia/Hedera, riesgo, FALCON y arquitectura.
- Google OAuth con PKCE, validación de identidad y sesión segura.
- IA generativa vía Groq; fallback local si no hay API key.
- Evidence Ledger: SHA-256 y verificación local. Sin PII on-chain.
- API de agentes con límites de entrada y rate limiting básico.

## Arquitectura
Fuentes autorizadas → adapters → event store privado → conciliación/riesgo → evidencia → Hedera HCS → verificador.

Belo y Hedera aún no están conectados. Usar datos sintéticos hasta obtener permisos y sandbox. FALCON/FN-DSA permanece en laboratorio.

## Estado
MVP de interfaz, agentes y evidencia local implementado. Google OAuth y Groq requieren credenciales. No se ejecutan pagos.

## Inicio
Ver [Setup](docs/SETUP.md), [Arquitectura](docs/TRUSTOPS_ARCHITECTURE.md), [Seguridad](docs/SECURITY_THREAT_MODEL.md) y [Roadmap](docs/TRUSTOPS_ROADMAP.md).

**Propuesto por ElCryptoBoy.**