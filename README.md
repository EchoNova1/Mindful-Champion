# Mindful Champion — MVP

## Setup
1. Create project folder and add files above.
2. `cp .env.example .env.local` and fill in values (`OPENAI_API_KEY`, `ACCESS_CODE`, `NEXT_PUBLIC_PAYMENT_LINK`).
3. Install & run: `npm install && npm run dev` → open http://localhost:3000

## Stripe / Gumroad (MVP gating)
- Create a **monthly product** and a **Payment Link**.
- Set success redirect to `/thank-you`.
- On the success page (in the payment dashboard), display the same **ACCESS_CODE** you set in `.env.local`.
- Users purchase → see code → paste it in `/app` once → stored in localStorage.

## Upgrade later
- Replace access code with **Stripe Checkout + Webhooks + DB (Supabase)** to tie access to real subscriptions.
- Add email nudges, saved plans, analytics, etc.
