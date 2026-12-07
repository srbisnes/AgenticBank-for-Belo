# BELO TRUSTOPS — Arquitectura técnica

## Objetivo
Añadir inteligencia operativa y evidencia verificable sobre eventos financieros autorizados, sin reemplazar el core, custodiar activos ni ejecutar movimientos de dinero.

## Flujo
1. **Source adapters:** APIs/webhooks oficiales o fixtures sintéticos. Cada fuente tiene contrato versionado.
2. **Ingress gateway:** TLS, validación de firma del webhook, timestamp/nonce cuando aplique, rate limits, schema validation e idempotency key.
3. **Normalizer:** modelo canónico con event_id, source, operation_id, rail, amount, currency, status, occurred_at y referencias opacas.
4. **Private event store:** PostgreSQL. PII segregada, cifrado, RBAC y retención configurable.
5. **Reconciliation engine:** matching determinista por IDs y reglas; matching probabilístico solo como sugerencia. No inventar correspondencias.
6. **Risk/AI layer:** reglas + baseline estadístico primero. IA explica y prioriza; no autoriza pagos, congela fondos ni toma decisiones AML.
7. **Evidence service:** serialización canónica versionada, SHA-256, lotes Merkle opcionales y manifiesto de verificación.
8. **Hedera adapter:** publicar solo hash, versión de esquema, identificador aleatorio y metadatos mínimos en HCS. Nunca PII, saldos, direcciones personales ni documentos.
9. **Independent verifier:** recalcula hash, verifica inclusión/orden/consenso y muestra resultado verificable.
10. **Operations console:** conciliaciones, excepciones, historial, permisos y exportación auditada.

## Contratos y límites
- Toda integración Belo requiere autorización, documentación vigente y sandbox.
- Webhooks duplicados/reordenados deben ser idempotentes y tolerados.
- Eventos corregidos generan nueva versión; no se reescribe evidencia anterior.
- Human-in-the-loop para escalamiento, disputas y acciones de alto impacto.
- Fail closed: ante firma inválida, esquema desconocido o dependencia caída, no marcar evento como verificado.
- No enviar transacciones ni PII a modelos externos sin base legal, minimización y controles contractuales.

## FALCON / FN-DSA
Laboratorio separado para medir tamaño de firma, latencia, memoria, interoperabilidad, gestión de claves y rotación. Mantener crypto-agility con identificador de algoritmo y versión. No reemplaza TLS, firma de webhooks ni claves de billetera. No usar en producción hasta confirmar estándar final aplicable, biblioteca mantenida, validación criptográfica y auditoría independiente.

## Entornos
- local: fixtures sintéticos.
- test: integración aislada y claves de test.
- pilot: sandbox autorizado.
- production: fuera del alcance del MVP; exige aprobación de seguridad, legal, operaciones y Belo.

## Decisiones
HCS aporta orden/consenso y timestamp verificable; no es base de datos ni almacén de documentos. PostgreSQL conserva el registro operacional privado. La cadena almacena únicamente pruebas mínimas.

## Implementación disponible en el repositorio
- `/api/agents`: cinco perfiles especialistas; Groq o Gemini si hay credenciales, base de conocimiento local como fallback.
- `/api/operations`: fixtures sintéticos o lectura server-side desde Supabase cuando está configurado.
- `/api/events`: ingesta HMAC SHA-256 con validación de esquema e idempotencia por `event_id`; requiere event store y secreto.
- `/api/evidence/demo`: fingerprint SHA-256 y verificación local; no ancla en Hedera.
- `supabase/schema.sql`: tablas privadas, RLS habilitado y privilegios restringidos al rol de servicio.

La ingesta persistente requiere un proyecto Supabase dedicado y credenciales server-side. La API no acepta eventos si el almacenamiento y la clave de firma no están configurados.
