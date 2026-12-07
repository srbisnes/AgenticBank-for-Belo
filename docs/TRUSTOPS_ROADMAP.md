# Roadmap BELO TRUSTOPS — 120 días

Las fechas son estimaciones de planificación; dependen de acceso a sandbox, documentación, datos de prueba y responsables de Belo.

| Fase | Entregables | Gate de salida |
|---|---|---|
| Días 1–30 | Modelo canónico, fixtures sintéticos, threat model, contratos API, test harness | Tests de normalización/idempotencia y revisión de arquitectura |
| Días 31–60 | Ingesta, event store, matching determinista, cola de excepciones, dashboard | Reproducibilidad, trazabilidad y métricas sobre dataset etiquetado |
| Días 61–90 | Hedera Testnet adapter, hash/Merkle manifest, verifier, manejo de fallos | Pruebas de inclusión, reintentos, duplicados y no exposición de PII |
| Días 91–120 | Integración sandbox autorizada, piloto controlado, pentest y business case | Aprobación de Belo, legal, seguridad y operaciones |

## Métricas
- Exactitud/precision/recall de matching sobre dataset etiquetado.
- Excepciones por 1.000 eventos y falsos positivos.
- Tiempo medio desde detección hasta resolución.
- Porcentaje de eventos con evidencia verificable.
- Tiempo de verificación independiente.
- Disponibilidad, latencia p95, tasa de reintentos y eventos en DLQ.
- Coste por 1.000 eventos y coste de anclaje.

No publicar objetivos porcentuales hasta medir baseline con Belo. El primer piloto debe acordar SLO, dataset, ventana de medición y definición de éxito.

## Equipo de referencia
5 roles: Product/Fintech lead, backend & integrations, data/ML, blockchain/security, frontend/QA. Roles pueden combinarse en etapa prototipo; pentest y asesoría legal deben ser independientes.

## Modelo comercial a validar
Piloto pagado o co-desarrollo; luego SaaS B2B por volumen de eventos/entornos y módulos enterprise. No token, no custodia y no revenue-share hasta validar demanda, costos y marco legal.

## Dependencias críticas
Sandbox y API autorizada, especificaciones de webhooks, owner operativo, dataset anonimizado, aprobación de privacidad, presupuesto de infraestructura y revisión de seguridad.
