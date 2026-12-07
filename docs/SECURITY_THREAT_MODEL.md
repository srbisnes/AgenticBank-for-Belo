# Seguridad — Threat model inicial

## Activos
Eventos financieros, identificadores de operación, credenciales API, secretos de webhook, claves de firma, registros de auditoría, datos personales y disponibilidad del servicio.

## Amenazas y controles
| Amenaza | Control mínimo |
|---|---|
| Webhook falsificado | HMAC/firma según proveedor, rotación, timestamp/nonce y comparación constante |
| Replay/duplicados | Idempotency key, ventana temporal y constraint único |
| Eventos manipulados | Hash canónico, versionado de esquema y registro append-only |
| Exposición de PII | Minimización, cifrado, segregación, retención y no publicar PII en HCS |
| Prompt injection | Tratar texto externo como dato, no instrucciones; herramientas allowlist |
| Alucinación de IA | Salida estructurada, citas a eventos, confidence/abstención y revisión humana |
| Abuso de API | AuthN/AuthZ, RBAC, rate limit, cuotas y logs |
| Filtración de secretos | Secret manager, nunca commitear .env, rotación y escaneo CI |
| Compromiso de claves | KMS/HSM cuando aplique, separación de funciones y plan de revocación |
| Caída de Hedera | Cola durable, reintentos idempotentes y estado pendiente; nunca fingir anclaje |
| Dependencia vulnerable | Lockfile, SBOM, SCA y actualización controlada |

## Reglas no negociables
- No custodiar ni mover fondos.
- Ningún agente puede bloquear cuentas, transferir, convertir o liberar dinero.
- No afirmar cumplimiento AML/KYC ni certificación.
- No subir PII o documentos completos a blockchain.
- Separar ambientes, credenciales y permisos.
- Toda operación sensible requiere autorización humana y doble control.

## Validación antes de piloto
SAST, SCA, secret scanning, pruebas de autorización multi-tenant, fuzzing de parsers, pruebas de replay, revisión de privacidad, pentest independiente, backup/restore y plan de incidentes.

## Riesgo residual
Este documento es un baseline de diseño, no una auditoría ni certificación. Los controles deben probarse sobre el código y la infraestructura reales.

## Controles implementados en el prototipo
- Google OAuth Authorization Code + PKCE, state y nonce, validación de ID token y cookie de sesión HttpOnly.
- API de agentes: tamaño máximo de mensaje, historial acotado, rate limit best-effort y secretos solo en servidor.
- Ingesta: HMAC-SHA256 sobre el cuerpo raw, comparación de firma en tiempo constante, validación de esquema, límite de payload y clave única de evento.
- Supabase schema: RLS habilitado; privilegios anon/authenticated revocados; acceso solo desde servidor con clave de servicio.
- Evidencia: hash SHA-256 local. El endpoint informa explícitamente que no se ancló en Hedera.

Limitaciones: el rate limit en memoria no reemplaza un gateway distribuido; la sesión no tiene revocación centralizada; el event store no está provisionado; las pruebas de penetración no se han realizado. No desplegar como sistema financiero productivo hasta cerrar estos controles.
