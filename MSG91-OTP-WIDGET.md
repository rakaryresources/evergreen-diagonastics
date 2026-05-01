# MSG91 OTP Widget Endpoint Mechanism

This note documents the MSG91 widget-based OTP flow and checks it against the current Prisma schema.

## Endpoint Flow

### 1. Send OTP

Starts an OTP request for a phone number or email identifier.

```bash
curl --request POST \
  --url https://api.msg91.com/api/v5/widget/sendOtp \
  --header 'authkey: Enter your MSG91 authkey' \
  --header 'content-type: application/json' \
  --data '{
    "widgetId": "your widget id",
    "identifier": "email@gmail.com or mobile-no"
  }'
```

### 2. Verify OTP

Checks the OTP entered by the user.

```bash
curl --request POST \
  --url https://api.msg91.com/api/v5/widget/verifyOtp \
  --header 'authkey: Enter your MSG91 authkey' \
  --header 'content-type: application/json' \
  --data '{
    "widgetId": "your widget id",
    "reqId": "requestId from send OTP response",
    "otp": "client OTP"
  }'
```

### 3. Retry OTP

Requests another OTP attempt for the same session.

```bash
curl --request POST \
  --url https://api.msg91.com/api/v5/widget/retryOtp \
  --header 'authkey: Enter your MSG91 authkey' \
  --header 'content-type: application/json' \
  --data '{
    "widgetId": "your widget id",
    "reqId": "requestId from send OTP response",
    "retryChannel": "channel_id (optional)"
  }'
```

### 4. Verify Access Token

Validates the JWT access token returned after OTP verification.

```bash
curl --request POST \
  --url https://api.msg91.com/api/v5/widget/verifyAccessToken \
  --header 'authkey: Enter your MSG91 authkey' \
  --header 'content-type: application/json' \
  --data '{
    "access-token": "JWT access_token from verify OTP API"
  }'
```

## Schema Check

The current schema is aligned with the MSG91 widget flow.

### What maps well

- `OtpSession.provider` already defaults to `MSG91`.
- `OtpSession.phone` stores the phone number used in the OTP flow.
- `OtpSession.providerTxnId` can store the MSG91 request id returned from `sendOtp`.
- `OtpSession.status` covers the session lifecycle.
- `OtpSession.attempts` and `OtpSession.maxAttempts` support retry and verification limits.
- `OtpSession.expiresAt` and `OtpSession.verifiedAt` support expiry and verification tracking.
- `OtpSession.customerId` links OTP activity to a customer when the flow is customer-facing.
- `OtpPurpose` covers the intended use cases: customer onboarding, patient login, staff login, and B2B login.

### Fields that are not MSG91-specific

These fields are application-level tracking fields rather than MSG91 API requirements:

- `customerId`
- `attempts`
- `maxAttempts`
- `expiresAt`
- `verifiedAt`
- `status`

That is normal. MSG91 needs only the request/verification payloads, while the database stores lifecycle state for the application.

### Fields that are not currently stored separately

The schema does not have dedicated columns for every MSG91 widget value, but it does not need them:

- `widgetId` can be handled as a config value or environment setting.
- `reqId` can be stored in `providerTxnId`.
- `access-token` can be validated immediately and does not need to be persisted unless you explicitly want audit history.
- `retryChannel` can remain part of the retry request payload.

## Verdict

The schema looks correct for MSG91 OTP widget integration. It is not too large for the provider flow; it simply includes the extra application state needed to manage OTP sessions safely.

## Recommended Internal Flow

1. Create an `OtpSession` when `sendOtp` succeeds.
2. Save the MSG91 `reqId` in `providerTxnId`.
3. Keep `status = PENDING` until OTP verification succeeds.
4. Update `attempts` on retries or verification attempts.
5. Set `verifiedAt` and `status = VERIFIED` after successful verification.
6. Mark the session `FAILED` or `EXPIRED` when appropriate.
