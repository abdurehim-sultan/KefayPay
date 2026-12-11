# KefayPay JU — Group 2

Enhanced KefayPay prototype with React/Vite, Tailwind, Framer Motion, React Router, Lucide, Recharts, Express, Supabase Auth/PostgreSQL, QR generation/scanning, Open Payments SDK, Telegram bot and Telegram Mini App.

## Install and run

```bash
npm install
cp server/.env.example server/.env
cp client/.env.example client/.env.local
npm run dev
```

PowerShell:

```powershell
Copy-Item server/.env.example server/.env
Copy-Item client/.env.example client/.env.local
npm run dev
```

Frontend: http://localhost:5173. API health: http://localhost:4000/api/health.

## Supabase

Create a Supabase project and run `supabase/schema.sql` in SQL Editor. Enable Phone provider under Authentication and configure an SMS provider. Put the project URL and publishable key in `client/.env.local`. Put the project URL and service-role key in `server/.env`. Never put the service-role key in Vite variables or GitHub.

Supabase sends and verifies phone OTP. The app does not generate or reveal OTP values. Supabase supports test phone numbers with fixed codes for development; use a real SMS provider for actual SMS delivery.

## Open Payments

Default `PAYMENT_MODE=mock` is a clearly-labelled simulation. Set `PAYMENT_MODE=open-payments` only after configuring a compatible test wallet, key pair, key ID and scoped authorization grant tokens. The Open Payments SDK calls use the authenticated client. Incoming payment creation, quote creation and outgoing payment creation are wired to the documented SDK methods. Outgoing payment requires a valid quote and a grant issued after interactive user consent. This starter does not pretend to implement a provider's identity-provider consent UI; complete the grant request/redirect/continuation flow for the chosen wallet before showing an end-to-end outgoing payment.

Use a test wallet funded with play money. Never commit private keys or access tokens. A QR is a request reference, not proof of settlement. The backend must verify provider status before showing a transaction as successful.

Docs: https://openpayments.dev/overview/getting-started/ ; https://openpayments.dev/sdk/grant-create-incoming/ ; https://openpayments.dev/sdk/incoming-create/ ; https://openpayments.dev/sdk/grant-create-quote/ ; https://openpayments.dev/sdk/quote-create/ ; https://openpayments.dev/sdk/grant-create-outgoing/ ; https://openpayments.dev/sdk/outgoing-create/

## Telegram

Create a bot with BotFather, set `TELEGRAM_BOT_TOKEN` and `TELEGRAM_WEB_APP_URL` to the deployed HTTPS Mini App URL. The Mini App is `/telegram`. Backend validates `Telegram.WebApp.initData`; never trust `initDataUnsafe` by itself. Bot commands: `/start`, `/help`, `/app`, `/status`.

## Docker

```bash
docker compose up --build
```

## Render

Push to GitHub, create a Docker Web Service from this repository or use the Blueprint. Add secrets in Render environment settings. Use the root Dockerfile. Keep private keys as secret files, not in source control.

## Demo boundaries

Mock transactions are simulated. Open Payments requires compatible wallet credentials and authorization grants. A scanned QR never means payment is complete. Real-money use requires provider approval, security review and applicable compliance.
