# Security

## Product status
BELO TRUSTOPS is an independent prototype. It is not an official Belo product and does not imply a partnership. It does not custody, transfer, convert, or block real funds. All dashboard metrics and example events are synthetic.

## Authentication
Google OAuth uses Authorization Code + PKCE, state validation, verified Google ID tokens, and an HttpOnly session cookie. Configure `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REDIRECT_URI`, and a random `AUTH_SECRET` of at least 32 characters. Without OAuth credentials, the application remains in demo mode. Configure `DEMO_MODE=false` to disable unauthenticated demo access.

## AI
The Groq key is server-side only. The API limits message size and applies a best-effort in-memory rate limit. Conversation messages are not persisted. If no provider key is configured, specialist agents answer from a local domain knowledge base. No agent can execute payments or make AML decisions.

## Data
- Never commit API keys, tokens, OAuth secrets, or personal financial data.
- Do not send PII, balances, personal identifiers, or documents to Hedera.
- Store operational data privately with least-privilege access, encryption, and retention controls before any pilot.
- Treat external event text and AI output as untrusted input.
- Keep human approval for high-impact operational decisions.

## Integrations
Belo APIs and Hedera HCS are not connected in the current demo. Only integrate with authorized documentation, sandbox credentials, and written permission. FN-DSA/FALCON remains a research track until the applicable standard, libraries, interoperability, and independent review are validated.

## Before production
Run SAST, dependency and secret scanning, authorization tests, replay/idempotency tests, privacy review, independent penetration testing, backup/restore validation, incident response exercises, and legal/compliance review per jurisdiction.
