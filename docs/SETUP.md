# Setup & activation — BELO TRUSTOPS

## Local development
Requirements: Node.js 20+ and npm.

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
- Production: `https://agentic-bank-for-belo.vercel.app/api/auth/google/callback`

Set server-side variables in Vercel:
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `AUTH_SECRET` (already provisioned in the connected Vercel project; do not share it)
- `GOOGLE_REDIRECT_URI` (optional; callback origin is used if omitted)

Configure the production and local origins in the OAuth consent configuration. Never expose client secrets in browser variables.

The app uses Authorization Code + PKCE, state validation, Google ID-token verification, email_verified validation, nonce validation and an HttpOnly session cookie.

## Generative AI
Set `GROQ_API_KEY` in Vercel Production, Preview and Development to enable the hosted specialist LLM. Optionally set `GROQ_MODEL`.

Without a provider key, five specialists use the built-in domain knowledge engine. This is an offline fallback, not a generative model. Conversations remain in browser memory and are not persisted.

## Demo access
`DEMO_MODE=true` allows synthetic demo access while Google OAuth is not configured. Once OAuth is configured, agent API calls require a valid Google session. Set `DEMO_MODE=false` to disable public demo access.

## Belo / Hedera
Do not add private API credentials until Belo provides approved sandbox access, documentation and written authorization. Hedera Testnet anchoring is a separate milestone. The current evidence endpoint creates a local SHA-256 proof and reports `not-anchored`.

## Quality gates
```bash
npm run lint
npm test
npm run build
```

GitHub Actions runs lint, unit tests, a production dependency audit and a production build on pushes and pull requests to main.
