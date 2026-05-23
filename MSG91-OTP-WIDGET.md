# MSG91 OTP Integration Notes (Updated)

This project no longer uses the MSG91 widget flow.

## Current Architecture

We use **direct backend OTP APIs** only:

1. `POST /api/auth/otp/request`
- calls MSG91 `POST /api/v5/otp`
- creates local `OtpSession` in `PENDING`

2. `POST /api/auth/otp/verify`
- calls MSG91 `POST /api/v5/otp/verify`
- marks `OtpSession` as `VERIFIED` on success

3. `POST /api/auth/otp/retry`
- calls MSG91 `POST /api/v5/otp/retry`
- extends local session expiry

## Why Widget Was Removed

The widget introduced a parallel auth model (client popup + token verification) that conflicted with the app's own OTP session lifecycle.

The direct API flow keeps OTP control in backend routes and keeps frontend logic simple and consistent.

## Schema Mapping

`OtpSession` remains valid for this flow:

- `provider`: `DEV` or `MSG91`
- `providerTxnId`: request reference from MSG91 (or dev OTP in dev mode)
- `status`: `PENDING`/`VERIFIED`/`FAILED`/`EXPIRED`
- `attempts`, `blockedUntil`, `expiresAt`: server-side security controls

## Required Env Vars

- `MSG91_AUTH_KEY`
- `MSG91_OTP_TEMPLATE_ID`
- optional: `MSG91_OTP_LENGTH`, `MSG91_OTP_EXPIRY_MINUTES`
- optional: `FORCE_REAL_OTP=true` for local testing against real MSG91
