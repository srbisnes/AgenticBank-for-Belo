# Roadmap vigente — BELO TRUSTOPS

El plan de entrega está en [docs/TRUSTOPS_ROADMAP.md](docs/TRUSTOPS_ROADMAP.md).

## Estado verificado del repositorio
- Existe un frontend Next.js con datos de ejemplo.
- Existe un endpoint de simulación; no ejecuta pagos reales.
- Existe una cadena SHA-256 local de auditoría.
- No se verificó integración con APIs privadas de Belo.
- No se verificó anclaje Hedera HCS ni implementación FALCON.
- No se verificó un deployment Vercel activo.

## Próximos gates
1. Añadir pruebas automatizadas y validar build/lint.
2. Implementar event model, ingesta e idempotencia.
3. Construir conciliación y gestión de excepciones.
4. Integrar Hedera Testnet y verificador.
5. Ejecutar revisión de seguridad y solicitar piloto autorizado.

Los hitos dependen de sandbox, credenciales, datos de prueba y aprobaciones de Belo. No presentar funcionalidades planificadas como disponibles.
