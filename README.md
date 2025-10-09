# Mindful Champion — MVP

## Setup
1. Create project folder and add files above.
2. `cp .env.example .env.local` and fill in values:
   - `OPENAI_API_KEY`
   - `ACCESS_CODE`
   - `NEXT_PUBLIC_PAYMENT_LINK`
   - `NEXT_PUBLIC_SITE_NAME`
   - `SYSTEM_PROMPT`
3. Install & run: `npm install && npm run dev` → open http://localhost:3000

## Quick local preview
- The landing page and pricing page load without API keys, so you can run `npm run dev` immediately after install to inspect the current marketing copy and layout.
- To unlock the in-app coach, set an `ACCESS_CODE` in `.env.local` and enter it once inside `/app` (it will persist in `localStorage`).
- The chat experience streams completions from OpenAI (`gpt-4o-mini`); make sure your `OPENAI_API_KEY` and `SYSTEM_PROMPT` are set before testing conversations.

## Stripe / Gumroad (MVP gating)
- Create a **monthly product** and a **Payment Link**.
- Set success redirect to `/thank-you`.
- On the success page (in the payment dashboard), display the same **ACCESS_CODE** you set in `.env.local`.
- Users purchase → see code → paste it in `/app` once → stored in localStorage.

## Upgrade later
- Replace access code with **Stripe Checkout + Webhooks + DB (Supabase)** to tie access to real subscriptions.
- Add email nudges, saved plans, analytics, etc.
