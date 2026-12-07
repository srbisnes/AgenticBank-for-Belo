# BELO TRUSTOPS
**Inteligencia operativa y evidencia verificable para finanzas**

Propuesta independiente para Belo. No es producto oficial ni implica alianza. No custodia ni mueve fondos reales.

## Plataforma
- Dashboard interactivo y consola de conciliación multirriel con cola de excepciones sintéticas.
- 5 agentes especialistas: operaciones, evidencia/Hedera, riesgo, FALCON y arquitectura.
- Google OAuth con PKCE, validación de identidad y sesión segura.
- IA generativa vía Groq o Gemini; fallback local si no hay API key.
- Event ingestion HMAC preparada para Supabase; Evidence Ledger SHA-256 local. Sin PII on-chain.
- API de agentes con límites de entrada y rate limiting básico.

## Arquitectura
Fuentes autorizadas → adapters → event store privado → conciliación/riesgo → evidencia → Hedera HCS → verificador.

Belo y Hedera aún no están conectados. Usar datos sintéticos hasta obtener permisos y sandbox. FALCON/FN-DSA permanece en laboratorio.

## Estado
MVP de interfaz, agentes y evidencia local implementado. Google OAuth y el proveedor generativo requieren credenciales. No se ejecutan pagos.

## Presentación
[Pitch deck interactivo](docs/investors/index.html) · [Brief ejecutivo](docs/investors/INVESTOR_BRIEF.md)

## Inicio
Ver [Setup](docs/SETUP.md), [Quantum Lab](docs/QUANTUM_LAB.md), [Arquitectura](docs/TRUSTOPS_ARCHITECTURE.md), [Seguridad](docs/SECURITY_THREAT_MODEL.md) y [Roadmap](docs/TRUSTOPS_ROADMAP.md).

**Propuesto por ElCryptoBoy.**