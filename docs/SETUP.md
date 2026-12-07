# Setup & activation — BELO TRUSTOPS

## Local development
Requirements: Node.js 24.x and npm.

```bash
git clone https://github.com/srbisnes/AgenticBank-for-Belo.git
cd AgenticBank-for-Belo
cp .env.example .env.local
npm install
npm run dev
```

Open http://localhost:3000. Without external keys, the dashboard, local specialist knowledge and local evidence verifier work in demo mode.

## Google sign-in
Create an OAuth 2.0 Client ID of type Web application in Google Cloud Console.

Authorized redirect URIs:
- Local: `http://localhost:3000/api/auth/google/callback`
- Production: `https://agentic-bank-for-belo-srbisnes-projects.vercel.app/api/auth/google/callback`

Set server-side variables in Vercel:
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `AUTH_SECRET` (already provisioned in the connected Vercel project; do not share it)
- `GOOGLE_REDIRECT_URI` (optional; callback origin is used if omitted)

Configure the production and local origins in the OAuth consent configuration. Never expose client secrets in browser variables.

The app uses Authorization Code + PKCE, state validation, Google ID-token verification, email_verified validation, nonce validation and an HttpOnly session cookie.

## Generative AI
Set one of these server-side keys in Vercel Production, Preview and Development to enable the hosted specialist LLM:
- `GROQ_API_KEY` and optional `GROQ_MODEL`.
- `GEMINI_API_KEY` and optional `GEMINI_MODEL` (default `gemini-2.5-flash`).

Without a provider key, five specialists use the built-in domain knowledge engine. This is an offline fallback, not a generative model. Conversations remain in browser memory and are not persisted.

## Demo access
`DEMO_MODE=true` allows synthetic demo access while Google OAuth is not configured. Once OAuth is configured, agent API calls require a valid Google session. Set `DEMO_MODE=false` to disable public demo access.

## Persistent event store and signed ingestion
A dedicated Supabase project is required for durable event ingestion. Do not reuse an unrelated or paused project without an explicit decision. Apply [supabase/schema.sql](../supabase/schema.sql) in the Supabase SQL Editor. Enable the Data API for the `public` schema and ensure only the server-side `service_role` can access these tables; the schema revokes `anon` and `authenticated` privileges and enables RLS.

Set these server-side Vercel variables after provisioning the database:
- `TRUSTOPS_ADMIN_EMAILS` (comma-separated allowlist of verified Google account emails)
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY` (or the Supabase secret key; never expose it as `NEXT_PUBLIC_*`)
- `EVENT_INGESTION_SECRET` (high-entropy signing secret)

Send events to `POST /api/events` with `x-trustops-signature: sha256=<hex>`, where the hex value is HMAC-SHA256 of the exact raw request body using `EVENT_INGESTION_SECRET`. The `eventId` is the idempotency key. The endpoint rejects unsigned, malformed, oversized or duplicate events.

Without Supabase credentials, `GET /api/operations` serves clearly labeled synthetic fixtures and ingestion stays disabled.

## Hedera Consensus Service (Testnet)
The optional anchor route uses the official Hiero JavaScript SDK and publishes only a SHA-256 fingerprint plus a schema version. It never sends raw events, amounts, account identifiers or PII.

Configure these server-side variables: `HEDERA_NETWORK=testnet`, `HEDERA_ACCOUNT_ID`, `HEDERA_PRIVATE_KEY`, and `HEDERA_TOPIC_ID`. The topic must already exist and accept messages from the configured operator. Configure `TRUSTOPS_ADMIN_EMAILS` with a comma-separated allowlist of verified Google accounts. Google OAuth must be active before the route accepts anchor requests. Use a funded Hedera Testnet account only; do not place mainnet keys in the demo.

The Evidence Ledger button remains disabled until OAuth and Hedera Testnet settings are present.

## Belo / Hedera
Do not add private API credentials until Belo provides approved sandbox access, documentation and written authorization. The optional anchor route submits only the SHA-256 fingerprint to Hedera Testnet when the operator, topic and verified Google admin credentials are configured. Without them, evidence remains local and explicitly unanchored.

## Quality gates
```bash
npm run lint
npm test
npm run build
```

GitHub Actions runs lint, unit tests, a production dependency audit and a production build on pushes and pull requests to main.
