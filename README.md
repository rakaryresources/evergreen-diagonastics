# Evergreen Diagnostic.

Next.js App Router scaffold for a medical diagnostic platform with individual,
family, and business billing support.

## Data model

The Prisma schema now models the platform around these core records:

- `Patient`: individual patient with unique `patientCode`, names,
  phone, optional family link, optional business link, and onboarding OTPs.
- `Family`: billing group for multiple patients, with an optional primary
  patient.
- `Business`: business account for corporate, hospital, insurance, clinic, or lab
  organizations.
- `Employee`: operational staff with roles and approval status.
- `Admin`: admin profile linked to approved employees, used for staff approval.
- `BillingRecord`: bill raised against exactly one target type: patient,
  family, or business.
- `BillingLineItem`, `Payment`, `PatientLink`, `OtpSession`, and `AuditLog`
  support billing detail, payment tracking, relationship changes, MSG91 OTP
  onboarding, and operational history.

Prisma follows the current ESM-first setup:

- `prisma/schema.prisma` uses `provider = "prisma-client"` and outputs to
  `generated/prisma`.
- `prisma.config.ts` loads `DATABASE_URL` from the environment.
- `src/lib/db.ts` creates `PrismaClient` with `@prisma/adapter-pg`.

## Run locally

1. Install dependencies:

```bash
bun install
```

2. Copy environment values and set `DATABASE_URL`:

```bash
cp .env.example .env
```

3. Generate Prisma Client:

```bash
bun run db:generate
```

4. Validate or migrate the database:

```bash
bun run db:validate
bun run db:migrate
```

5. Start dev server:

```bash
bun run dev
```

6. Open:

`http://localhost:3000`
