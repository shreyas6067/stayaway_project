# StayAway Base Project

React (Vite) frontend with one working module: WhatsApp OTP authentication using Supabase database + Edge Functions.

## Stack
- Frontend: React, React Router, Tailwind CSS
- Backend: Supabase Postgres + Edge Functions
- Auth Strategy: Custom OTP flow (no Supabase Auth)

## Frontend structure
- src/modules/auth/PhoneInput.jsx
- src/modules/auth/OtpVerification.jsx
- src/modules/auth/AuthWrapper.jsx
- src/modules/auth/authService.js
- src/layout/MainLayout.jsx
- src/pages/Home.jsx
- src/App.jsx
- src/main.jsx

## Setup
1. Install dependencies:
   npm install
2. Create frontend env:
   copy .env.example .env
3. Add values in `.env`:
   VITE_SUPABASE_URL=...
   VITE_SUPABASE_ANON_KEY=...
4. Run frontend:
   npm run dev

## Supabase backend
1. Run SQL migration in Supabase SQL editor:
   supabase/migrations/20260228103000_init_stayaway.sql
2. Create edge functions in your Supabase project:
   - send-otp
   - verify-otp
3. Deploy functions from this repo:
   supabase functions deploy send-otp
   supabase functions deploy verify-otp
4. Set function secrets:
   - SUPABASE_URL
   - SUPABASE_SERVICE_ROLE_KEY
   - WHATSAPP_PHONE_NUMBER_ID
   - WHATSAPP_ACCESS_TOKEN
   - WHATSAPP_TEMPLATE_NAME
   - WHATSAPP_TEMPLATE_LANGUAGE

## Route map
- `/` : phone input + OTP verification flow
- `/home` : post-login temporary landing page
