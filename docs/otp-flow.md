# OTP Verification Flow

## Overview

The app uses a **single server-driven OTP flow** for login/signup:

- **Dev mode**: hardcoded OTP `123456`
- **Real mode**: MSG91 Direct OTP API (`/api/v5/otp`, `/api/v5/otp/verify`, `/api/v5/otp/retry`)

There are two audiences:

- **patient** (individuals)
- **business** (organizations)

## Mode Switch

| Mode | Condition | Behavior |
|---|---|---|
| Dev | `NODE_ENV !== "production"` and `FORCE_REAL_OTP !== "true"` | OTP is `123456`, verified locally by backend |
| Real | `NODE_ENV === "production"` or `FORCE_REAL_OTP === "true"` | OTP is sent/verified/retried via MSG91 direct APIs |

To test real OTP flow locally, set `FORCE_REAL_OTP="true"` and restart the dev server.

---

## Step 1 — Request OTP

**API:** `POST /api/auth/otp/request`  
**File:** `src/app/api/auth/otp/request/route.ts`

Input:

- `phone`
- `audience` (`patient` or `business`)

Behavior:

1. Checks if phone is blocked due to too many failed attempts.
2. Expires older pending OTP sessions for that phone + audience.
3. Dev mode:
- stores `123456` as `providerTxnId`
- creates `OtpSession` with `status=PENDING`
4. Real mode:
- calls MSG91 `sendOtp` helper (`src/lib/sms.ts`)
- creates `OtpSession` with `provider="MSG91"` and request id in `providerTxnId`

---

## Step 2 — Verify OTP

**API:** `POST /api/auth/otp/verify`  
**File:** `src/app/api/auth/otp/verify/route.ts`

Input:

- `phone`
- `otp`
- `audience`

Behavior:

1. Loads latest pending + unexpired `OtpSession`.
2. Dev mode: compares OTP with stored `providerTxnId`.
3. Real mode: calls MSG91 `verifyOtp(phone, otp)`.
4. If invalid:
- increments attempts
- blocks for 5 minutes after max attempts
5. If valid:
- marks session `VERIFIED`
- resolves existing profile (`Patient` or `Business`)
- creates Supabase session for existing users, or returns onboarding token for new users

---

## Step 3 — Retry OTP

**API:** `POST /api/auth/otp/retry`  
**File:** `src/app/api/auth/otp/retry/route.ts`

Input:

- `phone`
- `audience`

Behavior:

1. Finds latest pending + unexpired session.
2. Dev mode: extends expiry.
3. Real mode: calls MSG91 `retryOtp(phone)`.
4. Extends session expiry window by 5 minutes.

---

## Frontend Flow

**Component:** `src/components/otp-login-form.tsx`

The UI is now the same in both dev and production:

1. Enter phone and submit to `/api/auth/otp/request`
2. Enter OTP and submit to `/api/auth/otp/verify`
3. Use `Resend` button to call `/api/auth/otp/retry`

No widget script or widget token callback is used.

---

## Environment Variables

| Variable | Used by | Purpose |
|---|---|---|
| `MSG91_AUTH_KEY` | Server (`src/lib/sms.ts`) | MSG91 auth key |
| `MSG91_OTP_TEMPLATE_ID` | Server (`src/lib/sms.ts`) | OTP template id for `/api/v5/otp` |
| `MSG91_OTP_LENGTH` (optional) | Server (`src/lib/sms.ts`) | OTP digits (default `6`) |
| `MSG91_OTP_EXPIRY_MINUTES` (optional) | Server (`src/lib/sms.ts`) | OTP expiry minutes (default `5`) |
| `FORCE_REAL_OTP` | Server route handlers | Forces real MSG91 mode in local development |

---

## Key Files

| Layer | File | Purpose |
|---|---|---|
| API - Request OTP | `src/app/api/auth/otp/request/route.ts` | Creates OTP session and triggers OTP send |
| API - Verify OTP | `src/app/api/auth/otp/verify/route.ts` | Validates OTP and establishes login/onboarding |
| API - Retry OTP | `src/app/api/auth/otp/retry/route.ts` | Resends OTP / extends pending session |
| MSG91 adapter | `src/lib/sms.ts` | Direct MSG91 OTP API integration |
| Frontend Form | `src/components/otp-login-form.tsx` | Phone + OTP UI for both environments |
| Auth session helpers | `src/lib/auth/session.ts` | Supabase user linking and token generation |
| DB schema | `prisma/schema.prisma` | `OtpSession` lifecycle model |

---

## Database: `OtpSession`

| Field | Purpose |
|---|---|
| `phone` | Phone number being verified |
| `purpose` | `PATIENT_LOGIN` or `BUSINESS_LOGIN` |
| `provider` | `DEV` or `MSG91` |
| `providerTxnId` | Dev OTP (`123456`) or MSG91 request reference |
| `attempts` / `maxAttempts` | Wrong OTP tracking |
| `expiresAt` | OTP/session expiry |
| `status` | `PENDING` → `VERIFIED` / `FAILED` / `EXPIRED` |
| `blockedUntil` | Cooldown after repeated failures |
| `verifiedAt` | Timestamp of successful verification |
| `consumedAt` | Timestamp after session is consumed for login/onboarding |
