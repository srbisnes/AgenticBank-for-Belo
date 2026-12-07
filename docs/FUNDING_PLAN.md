# Plan de validación y financiamiento — BELO TRUSTOPS

Todas las cifras de presupuesto, precio y adopción deben estimarse con alcance acordado y cotizaciones reales. No se inventan resultados ni mercado direccionable.

## Etapa 1 — Prototipo y discovery (0–30 días)
- Consolidar modelo de eventos, fixtures y pruebas.
- Entrevistas con responsables de operaciones, conciliación, seguridad y producto.
- Definir dataset anonimizado, métricas y criterios de éxito.
- Confirmar requisitos de sandbox y privacidad.

## Etapa 2 — Piloto técnico (31–90 días)
- Event store privado, ingesta HMAC e idempotencia.
- Matching determinista y cola de excepciones.
- Verificación de evidencia y Hedera Testnet.
- Pruebas de seguridad, resiliencia y calidad de datos.

## Etapa 3 — Evaluación y escalado (91–120 días)
- Piloto en sandbox autorizado.
- Comparativa antes/después.
- Pentest independiente y revisión legal.
- Business case con costes reales por evento, soporte e infraestructura.

## Equipo de referencia
Product/fintech lead, backend/integrations, data/ML, blockchain/security y frontend/QA. Pentest y asesoría legal deben ser independientes.

## Modelo comercial a validar
Piloto pagado o co-desarrollo; luego SaaS B2B/API por volumen de eventos, entornos y módulos enterprise. No token, no custodia.

## Métricas
Precisión/recall de matching, falsos positivos, excepciones por 1.000 eventos, tiempo de resolución, porcentaje de evidencia verificable, latencia p95, disponibilidad y coste por 1.000 eventos.

## Dependencias
Acceso sandbox autorizado, documentación de API/webhooks, dataset anonimizado, aprobación de privacidad, event store dedicado y owner de operaciones.
