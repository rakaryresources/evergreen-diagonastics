# Evergreen Diagnostic — Architecture & Folder Structure

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Runtime** | Bun | Package manager, script runner, test runner |
| **Framework** | Next.js 16 (App Router) | Full-stack React framework with SSR, RSC, and API routes |
| **UI** | React 19 | Component rendering |
| **Language** | TypeScript 5.9 | Static typing |
| **Styling** | Tailwind CSS v4 + PostCSS | Utility-first CSS with OKLCH CSS custom properties |
| **Components** | shadcn/ui (base-nova) + Radix UI + Base UI | Accessible pre-built UI primitives |
| **Icons** | HugeIcons + Lucide | Icon libraries |
| **Tables** | TanStack React Table v8 | Headless data tables |
| **Validation** | Zod v4 | Schema validation for API inputs |
| **Database** | PostgreSQL (Supabase) | Primary data store |
| **ORM** | Prisma 7.x + `@prisma/adapter-pg` | Type-safe database access via `pg` driver pool |
| **Auth** | Supabase Auth | Email/password + phone OTP authentication |
| **SMS** | MSG91 Direct OTP API | OTP delivery for patient/business login |
| **Toasts** | Sonner | Toast notifications |
| **Theme** | next-themes | Dark/light mode toggle |
| **Font** | Brockmann (local OTF) | Custom typography loaded via `next/font/local` |
| **Analytics** | Vercel Analytics + Speed Insights | Production monitoring |
| **OTP Input** | input-otp | OTP code input component |
| **Encryption** | Node.js `crypto` | SHA-256 OTP hashing + timing-safe comparison |
| **Design Tokens** | OKLCH CSS Variables | Color system across light/dark themes |

---

## Folder Structure (Complete)

```
evergreen/
├── .agents/skills/                        # AI agent skill definitions (not part of app)
├── .env                                    # Environment secrets (gitignored)
├── .env.example                            # Environment variable template
├── .gitignore
├── .vscode/mcp.json                        # VS Code MCP server config
├── CLAUDE.md                               # Claude AI instructions (use Bun)
├── DESIGN_SYSTEM.md                        # Design system documentation
├── MSG91-OTP-WIDGET.md                     # OTP integration docs
├── README.md                               # Project overview
├── bun.lock                                # Bun lockfile
├── components.json                         # shadcn/ui configuration
│
├── docs/
│   ├── admin-flow.md                       # Admin bootstrap + credentials login flow
│   ├── otp-flow.md                         # OTP request/verify/retry flow
│   └── architecture.md                     # THIS FILE
│
├── generated/prisma/                       # Auto-generated Prisma client
│   ├── browser.ts
│   ├── client.ts
│   ├── commonInputTypes.ts
│   ├── enums.ts
│   ├── models.ts
│   ├── internal/
│   └── models/                             # Admin, AuditLog, Branch, Business, etc.
│
├── prisma/
│   ├── schema.prisma                       # Database schema (10 models, 12 enums)
│   ├── prisma.config.ts                    # Prisma config (ESM, DIRECT_URL env var)
│   └── migrations/                         # Database migrations
│       ├── 20260523135617_init/
│       └── 20260524152911_add_business_employees/
│
├── public/
│   ├── fonts/                              # Brockmann-Regular/Medium/SemiBold.otf
│   ├── hero.png                            # Hero section image
│   ├── login-bg.svg                        # Login page background
│   └── logo.webp                           # App logo
│
├── scripts/
│   └── seed-admin.ts                       # Admin user seed script (creates Supabase + Prisma records)
│
├── src/
│   ├── proxy.ts                            # Next.js middleware — auth check, RBAC, route protection
│   │
│   ├── app/                                # Next.js App Router directory
│   │   ├── globals.css                     # Global styles (Tailwind v4 imports, OKLCH CSS vars)
│   │   ├── layout.tsx                      # Root layout (Brockmann font, ThemeProvider, Toaster)
│   │   ├── loading.tsx                     # Global loading state
│   │   ├── error.tsx                       # Global error boundary
│   │   ├── not-found.tsx                   # 404 page
│   │   ├── global-error.tsx                 # Global error boundary (outermost)
│   │   │
│   │   ├── (auth)/                         # Auth route group (unauthenticated pages)
│   │   │   ├── layout.tsx                  # Centered muted background layout
│   │   │   ├── login/                      # Login pages
│   │   │   │   ├── admin/page.tsx          # Admin email/password login
│   │   │   │   ├── employee/page.tsx       # Employee email/password login
│   │   │   │   ├── patient/page.tsx        # Patient phone OTP login
│   │   │   │   └── business/page.tsx       # Business phone OTP login
│   │   │   ├── signup/
│   │   │   │   └── patient/page.tsx        # Patient signup
│   │   │   └── verify-otp/
│   │   │       └── page.tsx               # OTP verification page
│   │   │
│   │   ├── (dashboard)/                    # Dashboard route group (authenticated pages)
│   │   │   ├── layout.tsx                  # Dashboard layout (sidebar + navbar + auth headers)
│   │   │   ├── loading.tsx
│   │   │   ├── error.tsx
│   │   │   │
│   │   │   ├── admin/                     # Admin dashboard
│   │   │   │   ├── page.tsx               # Overview/dashboard home
│   │   │   │   ├── patients/              # Patient management (list, detail, create)
│   │   │   │   ├── employees/             # Employee management
│   │   │   │   ├── business/              # Business management
│   │   │   │   ├── families/             # Family management
│   │   │   │   ├── billing/              # Billing
│   │   │   │   └── reports/             # Reports
│   │   │   │
│   │   │   ├── business/                  # Business dashboard
│   │   │   │   ├── page.tsx              # Overview
│   │   │   │   ├── employees/            # Business employee management
│   │   │   │   ├── orders/              # Orders
│   │   │   │   ├── reports/            # Reports
│   │   │   │   └── billing/            # Billing
│   │   │   │
│   │   │   ├── employee/                # Employee dashboard
│   │   │   │   ├── page.tsx             # Overview
│   │   │   │   ├── patients/            # Patient views
│   │   │   │   ├── tests/               # Test management
│   │   │   │   ├── business/            # Business views
│   │   │   │   ├── profile/             # Profile management
│   │   │   │   └── billing/             # Billing
│   │   │   │
│   │   │   └── patient/                  # Patient dashboard
│   │   │       ├── page.tsx              # Overview
│   │   │       ├── bookings/             # Bookings
│   │   │       ├── invoices/             # Invoices
│   │   │       └── reports/              # Reports
│   │   │
│   │   ├── (public)/                      # Public marketing pages (no auth required)
│   │   │   ├── layout.tsx                 # Header + Footer layout
│   │   │   ├── page.tsx                   # Home page (Hero, Stats, Features, etc.)
│   │   │   ├── about/page.tsx             # About page
│   │   │   ├── contact/page.tsx           # Contact page
│   │   │   ├── services/page.tsx          # Services page
│   │   │   └── employee/
│   │   │       ├── login/page.tsx         # Employee self-service login
│   │   │       └── register/page.tsx      # Employee self-service registration
│   │   │
│   │   ├── onboarding/
│   │   │   └── patient/page.tsx           # Patient onboarding flow (after OTP verify)
│   │   │
│   │   └── api/                           # API route handlers
│   │       ├── admin/                     # Admin-only APIs
│   │       │   ├── bootstrap/route.ts     # Initial admin setup (one-time, bootstrap key)
│   │       │   ├── patients/              # Patient CRUD APIs
│   │       │   ├── employees/             # Employee CRUD APIs
│   │       │   ├── business/              # Business CRUD APIs
│   │       │   ├── families/              # Family CRUD APIs
│   │       │   └── pincode/               # Pincode lookup API
│   │       ├── auth/                      # Authentication APIs
│   │       │   ├── otp/                   # OTP request, verify, retry
│   │       │   ├── password/              # Password-based login
│   │       │   └── session/              # Session establishment
│   │       ├── bills/route.ts             # Bills API
│   │       ├── business/employees/         # Business employee APIs
│   │       ├── employee/                  # Employee APIs
│   │       │   ├── me/                    # Employee profile
│   │       │   └── business/              # Employee-business relationship
│   │       ├── exports/route.ts           # Export API
│   │       ├── patient/onboard/route.ts   # Patient onboarding API
│   │       ├── reports/[type]/route.ts    # Reports API (dynamic type)
│   │       └── webhooks/sms/route.ts      # SMS webhook handler
│   │
│   ├── components/
│   │   ├── ui/                             # shadcn/ui components (30+ components)
│   │   │   ├── button.tsx                 # Button with variants
│   │   │   ├── card.tsx                   # Card container
│   │   │   ├── dialog.tsx                 # Modal dialog
│   │   │   ├── input.tsx                  # Input field
│   │   │   ├── select.tsx                # Select dropdown
│   │   │   ├── table.tsx                 # Table components
│   │   │   ├── toast.tsx                 # Toast notification
│   │   │   ├── tooltip.tsx               # Tooltip
│   │   │   └── ... (30+ more)
│   │   │
│   │   ├── dashboard/                     # Dashboard layout components
│   │   │   ├── app-sidebar.tsx            # Sidebar navigation (role-based)
│   │   │   ├── dashboard-layout.tsx       # Main layout wrapper (sidebar + content)
│   │   │   ├── dashboard-navbar.tsx       # Top navbar (user menu, notifications)
│   │   │   └── dashboard-stats.tsx       # Dashboard statistics cards
│   │   │
│   │   ├── public/                         # Public site components
│   │   │   ├── header.tsx                 # Site header (logo + nav links)
│   │   │   ├── footer.tsx                 # Site footer
│   │   │   ├── hero-section.tsx           # Hero banner
│   │   │   ├── features.tsx              # Feature showcase
│   │   │   ├── stats.tsx                 # Statistics counters
│   │   │   ├── pricing.tsx               # Pricing cards
│   │   │   ├── testimonials.tsx          # Testimonial carousel
│   │   │   ├── clinic-growth.tsx          # Clinic growth section
│   │   │   ├── financial-benefits.tsx     # Financial benefits section
│   │   │   └── dashboard-mockup.tsx       # Dashboard preview mockup
│   │   │
│   │   ├── patients/                       # Patient components
│   │   │   ├── patient-list.tsx           # Paginated patient table
│   │   │   ├── patient-detail-view.tsx    # Patient detail page
│   │   │   ├── patient-create-dialog.tsx  # Create patient modal
│   │   │   ├── patient-personal-form.tsx  # Personal info form step
│   │   │   ├── patient-address-form.tsx  # Address form step
│   │   │   ├── patient-avatar.tsx         # Patient avatar
│   │   │   └── patient-profile-grid.tsx   # Profile info grid
│   │   │
│   │   ├── employees/                      # Employee components
│   │   │   ├── employee-list.tsx          # Paginated employee table
│   │   │   ├── employee-detail-view.tsx   # Employee detail page
│   │   │   ├── employee-personal-form.tsx # Personal info form
│   │   │   ├── employee-address-form.tsx  # Address form
│   │   │   ├── employee-avatar.tsx        # Employee avatar
│   │   │   ├── employee-profile-grid.tsx  # Profile info grid
│   │   │   └── status-badge.tsx           # Status badge (Active/Suspended/Terminated)
│   │   │
│   │   ├── business/                        # Business components
│   │   │   ├── business-list.tsx          # Business list/table
│   │   │   ├── business-detail-view.tsx   # Business detail page
│   │   │   └── business-form.tsx          # Business create/edit form
│   │   │
│   │   ├── business-employees/             # Business employee components
│   │   │   ├── business-employee-list.tsx         # Employee list under business
│   │   │   ├── business-employee-detail-view.tsx # Employee detail
│   │   │   └── business-employee-add-dialog.tsx  # Add employee to business
│   │   │
│   │   ├── families/                       # Family components
│   │   │   ├── family-list.tsx            # Family list/table
│   │   │   ├── family-create-dialog.tsx   # Create family modal
│   │   │   └── duplicate-phones-list.tsx  # Duplicate phone numbers list
│   │   │
│   │   ├── credentials-dialog.tsx          # Show credentials after creation
│   │   ├── login-form.tsx                 # Email/password login form
│   │   ├── otp-login-form.tsx             # Phone OTP login form
│   │   ├── patient-onboarding-form.tsx    # Patient self-registration form
│   │   ├── theme-provider.tsx             # next-themes wrapper
│   │   └── third-party-error-suppression.tsx # Suppress third-party library errors
│   │
│   ├── hooks/
│   │   └── use-mobile.ts                  # Mobile breakpoint detection hook
│   │
│   └── lib/
│       ├── api/
│       │   └── business-list.ts           # Shared paginated business list API helper
│       ├── auth/
│       │   ├── email-conflict.ts          # Email conflict detection across entities
│       │   ├── get-user.ts                # Extract AuthUser from request headers
│       │   ├── rbac.ts                    # Role-based access control (requireRole, requireAdmin, etc.)
│       │   └── session.ts                 # Supabase auth session management
│       ├── supabase/
│       │   ├── admin.ts                   # Supabase admin client (service_role key — bypasses RLS)
│       │   ├── client.ts                  # Supabase browser client (anon key — respects RLS)
│       │   ├── middleware.ts              # Supabase SSR server client for middleware
│       │   └── server.ts                  # Supabase SSR server client for Route Handlers & RSC
│       ├── validations/                    # Zod input schemas
│       │   ├── business.ts                # Business creation/validation schemas
│       │   ├── business-employee.ts        # Business employee schemas
│       │   ├── employee.ts                # Employee creation/validation schemas
│       │   ├── patient.ts                 # Patient creation/validation schemas
│       │   └── utils.ts                   # Shared validation utilities
│       ├── utils/                          # Utility modules
│       │   ├── age.ts                     # Age calculation from DOB
│       │   ├── crypto.ts                  # Password generation, OTP hashing
│       │   ├── date.ts                    # Date formatting utilities
│       │   └── title-case.ts              # Title case string transformation
│       ├── db.ts                           # Prisma client singleton (pg Pool adapter, connection pooling)
│       ├── id-generator.ts                # Code prefix constants + generateCode/generateUniqueCode
│       ├── otp.ts                          # OTP generation + SHA-256 hashing + timing-safe comparison
│       ├── sms.ts                          # MSG91 direct OTP API client (send/verify/retry)
│       ├── types/types.ts                  # Shared TypeScript type definitions (DTOs)
│       └── utils.ts                        # cn() utility (clsx + tailwind-merge)
│
├── next.config.ts                          # Next.js config (reactStrictMode: true)
├── package.json                            # Dependencies and scripts
├── postcss.config.mjs                      # PostCSS config (@tailwindcss/postcss)
├── tailwind.config.ts                      # Tailwind config (content paths)
└── tsconfig.json                           # TypeScript config (strict, path alias @/ -> src/)
```

---

## How Things Work

### 1. Routing Architecture (Next.js App Router)

Next.js App Router uses **route groups** `(…)` to organize pages by auth state:

| Route Group | Purpose | Auth Required |
|-------------|---------|--------------|
| `(auth)` | Login, signup, OTP verification | No |
| `(public)` | Marketing site (home, about, contact, services) | No |
| `(dashboard)` | Role-specific dashboards (admin, business, employee, patient) | Yes |
| `onboarding/` | Patient self-registration after OTP | No (has own token) |

Each route group has its own `layout.tsx` that wraps children with the appropriate shell:

- **`(auth)` layout** — centered card on muted background
- **`(public)` layout** — Header + Footer
- **`(dashboard)` layout** — Sidebar + Navbar + auth context

### 2. Middleware / Proxy (`src/proxy.ts`)

This file acts as the Next.js middleware. It runs on **every request** (except static assets) and:

1. **Skips** public paths (/, /about, /contact, /services, /login/*, /signup/*, /verify-otp, /onboarding/*)
2. **Skips** public API prefixes (/api/auth, /api/webhooks, /api/patient/onboard, /api/admin/bootstrap)
3. **Validates** the Supabase session cookie using `@supabase/ssr`
4. **Redirects** unauthenticated users to `/login`
5. **Sets auth headers** on the request: `x-auth-user-id`, `x-auth-user-email`, `x-auth-user-role`, `x-auth-user-name`
6. **Enforces RBAC** — users can only access routes matching their role: super_admin/admin → `/admin`, employee → `/employee`, business → `/business`, patient → `/patient`
7. **Enforces API RBAC** — same role-based access for protected API prefixes
8. **Redirects** authenticated users away from login/signup to their dashboard

### 3. Authentication System

The app supports **two authentication methods**:

#### Email/Password (Admin, Employee)

```
User → POST /api/auth/password/login {email, password, role}
     → Supabase Auth signInWithPassword()
     → Role checked against app_metadata.role
     → Session cookies set
     → Redirect to role dashboard
```

#### Phone OTP (Patient, Business)

```
User → POST /api/auth/otp/request {phone, audience}
     → OtpSession created in DB
     → Dev mode: hardcoded OTP "123456"
     → Prod mode: MSG91 Direct API sends SMS
     → Frontend receives OTP input
     → POST /api/auth/otp/verify {phone, otp, audience}
     → OTP hashed & compared (timing-safe)
     → If new user: returns needsOnboarding + token
     → If existing user: Supabase session established
     → Redirect to role dashboard or onboarding
```

#### Admin Bootstrap

```
POST /api/admin/bootstrap (requires x-bootstrap-key header matching ADMIN_BOOTSTRAP_KEY env var)
    → Creates Supabase Auth user with admin role
    → Creates Admin record in Prisma DB
    → Returns credentials (one-time setup)
```

### 4. Role-Based Access Control (`src/lib/auth/rbac.ts`)

5 roles with hierarchical access:

| Role | Route Prefix | API Prefix | Dashboard |
|------|-------------|-----------|-----------|
| `super_admin` | /admin | /api/admin | Full admin panel |
| `admin` | /admin | /api/admin | Admin panel |
| `employee` | /employee | /api/employee | Employee dashboard |
| `business` | /business | /api/business | Business dashboard |
| `patient` | /patient | (none) | Patient dashboard |

**Enforcement points:**
- **Proxy/middleware** — blocks route access at the edge
- **API routes** — call `requireRole()`, `requireAdmin()`, `requireEmployeeFromRequest()`, etc. to verify auth headers
- **Server components** — read auth headers from `headers()` to conditionally render UI

**`resolveProfile(userId)`** — queries all 4 entity tables (Admin, Employee, Patient, Business) in parallel to determine which profile a Supabase user belongs to.

### 5. Database Layer (`src/lib/db.ts`)

- Uses **Prisma 7.x** as the ORM with the **`@prisma/adapter-pg`** adapter
- **PostgreSQL** hosted on Supabase (connection string via `DATABASE_URL` env var)
- Connection pooling via `pg.Pool` (max 10 connections, 30s idle timeout, 5s connect timeout)
- **Singleton pattern** — Prisma client is cached on `globalThis` in development to survive hot reloads
- SSL enforced: if `sslmode` is set in the connection URL, it's upgraded to `verify-full`

### 6. Database Schema (Prisma)

10 models with 12 enums:

| Model | Description | Unique Identifier |
|-------|-------------|-----------------|
| `Admin` | Platform admins | `adminCode` (prefix `!`) |
| `Employee` | Lab/diagnostic staff | `employeeCode` |
| `EmployeeAddress` | Employee address + WhatsApp | linked to Employee |
| `Patient` | Individual patients | `patientCode` (prefix `$`) |
| `Business` | Corporate/org accounts | `businessCode` (prefix `@`) |
| `BusinessEmployee` | Employees of businesses | `employeeCode` |
| `Branch` | Lab branches | `branchCode` |
| `Family` | Patient family groups | `familyCode` (prefix `#`) |
| `FamilyMember` | Family-patient links | role (HEAD/SPOUSE/CHILD/etc.) |
| `OtpSession` | OTP tracking | phone + purpose + status lifecycle |
| `AuditLog` | Change audit trail | entityType + action + oldData/newData (JSON) |
| `PatientBusinessLink` | Patient-Business relationships | unique [patientId, businessId] |

Key relationships:
- Admin/Employee/Patient/Business all have a `userId` linking to their Supabase Auth user
- Employee belongs to a Branch
- BusinessEmployee links to both Business and Patient
- FamilyMember links Family to Patient with a role

### 7. Code Generation (`src/lib/id-generator.ts`)

Each entity gets a prefixed unique code:

| Entity | Prefix | Format | Example |
|--------|--------|--------|---------|
| Admin | `!` | `!` + 7 alphanumeric chars | `!A3K9M2X` |
| Patient | `$` | `$` + 7 alphanumeric chars | `$P7B2N5Q` |
| Family | `#` | `#` + 7 alphanumeric chars | `#F1D4H8J` |
| Business | `@` | `@` + 7 alphanumeric chars | `@B9C3L6W` |

The `generateUniqueCode()` function checks for existing records to avoid collisions.

### 8. OTP System (`src/lib/otp.ts` + `src/lib/sms.ts`)

**OTP Generation:**
- 6-digit random numeric code generated server-side
- Hashed with SHA-256 before storage
- Verified with `crypto.timingSafeEqual` to prevent timing attacks

**OTP Session Lifecycle:**
```
PENDING → VERIFIED / EXPIRED / FAILED
```

**MSG91 Integration (`src/lib/sms.ts`):**
- Send OTP: `POST https://api.msg91.com/api/v5/otp`
- Verify OTP: `GET https://api.msg91.com/api/v5/otp/verify`
- Retry OTP: `GET https://api.msg91.com/api/v5/otp/retry`
- Fallback between two base URLs (control.msg91.com → api.msg91.com)

**Dev Mode:**
- Hardcoded OTP `123456` (overridden by `FORCE_REAL_OTP=true` env var)

### 9. Supabase Client Strategy (`src/lib/supabase/`)

3 different Supabase clients for different contexts:

| File | Context | Key | Purpose |
|------|---------|-----|---------|
| `admin.ts` | Server-side privileged ops | `SUPABASE_SERVICE_ROLE_KEY` | Bypasses RLS — admin bootstrap, user creation |
| `client.ts` | Browser/client components | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Client-side auth with RLS |
| `server.ts` | Route Handlers & RSC | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Server-side auth with cookie management |
| `middleware.ts` | Middleware/proxy | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Session validation at the edge |

### 10. Frontend Component Architecture

**Component Organization:**
- `ui/` — shadcn/ui primitives (Button, Card, Dialog, Input, Select, Table, etc.)
- `dashboard/` — Layout shell components (sidebar, navbar, stats)
- `public/` — Marketing site sections (header, footer, hero, features, pricing)
- `patients/` — Patient CRUD components (list, detail, create, forms, avatar)
- `employees/` — Employee CRUD components
- `business/` — Business CRUD components
- `business-employees/` — Business employee sub-components
- `families/` — Family management components

**Data Flow Pattern:**
1. Server component reads auth headers via `headers()`
2. Server component fetches data via Prisma
3. Data passed as props to client components
4. Client components handle mutations via `fetch()` to API routes
5. API routes validate with Zod, check RBAC, execute Prisma operations

### 11. Validation (`src/lib/validations/`)

All API inputs are validated using **Zod schemas** before processing:

- `business.ts` — Business creation/update schemas
- `business-employee.ts` — Business employee schemas
- `employee.ts` — Employee creation/update schemas
- `patient.ts` — Patient creation/update schemas
- `utils.ts` — Shared validation helpers (phone, email, etc.)

### 12. Style System

**Tailwind CSS v4** with **OKLCH color space** CSS custom properties:

- Colors defined as CSS variables in `globals.css` (light/dark themes)
- Design tokens: neutral-first palette with emerald brand accents
- Brand colors: `#059669` (primary), `#047857` (dark), `#0A3A2E` (deep)
- 4px base spacing unit, 8px grid
- Border radius scale: none → sm → md → lg → xl → 2xl → full
- Shadow scale: xs → sm → md → lg → xl
- Theme switching via `next-themes`

### 13. Environment Variables

Key env vars (see `.env.example`):

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | PostgreSQL connection (pooled, via Supabase) |
| `DIRECT_URL` | Direct PostgreSQL connection (for Prisma migrations) |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key (public) |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (secret — bypasses RLS) |
| `MSG91_AUTH_KEY` | MSG91 API auth key |
| `MSG91_OTP_TEMPLATE_ID` | MSG91 OTP template ID |
| `MSG91_SENDER_ID` | MSG91 sender ID |
| `ADMIN_BOOTSTRAP_KEY` | One-time admin setup secret |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Seed admin credentials |
| `FORCE_REAL_OTP` | Set to "true" to use real MSG91 OTP in development |

### 14. Scripts

| Command | Purpose |
|---------|---------|
| `bun run dev` | Start Next.js dev server |
| `bun run build` | Production build |
| `bun run start` | Start production server |
| `bun run typecheck` | TypeScript type checking |
| `bun run db:generate` | Generate Prisma client |
| `bun run db:validate` | Validate Prisma schema |
| `bun run db:migrate` | Run Prisma migrations |
| `bun run db:studio` | Open Prisma Studio |
| `bun run seed:admin` | Seed admin user |

---

## Request Lifecycle (Full Example)

**Patient logs in via OTP:**

```
1. User visits /login/patient
2. (auth) layout.tsx renders centered login card
3. User enters phone number → frontend calls POST /api/auth/otp/request
4. API creates OtpSession (PENDING) in DB
5. Dev mode: returns hardcoded OTP "123456" / Prod: MSG91 sends SMS
6. User redirected to /verify-otp?phone=...&audience=patient
7. User enters OTP → frontend calls POST /api/auth/otp/verify
8. API hashes OTP, compares with timing-safe equal
9. OtpSession status → VERIFIED
10. API checks if Patient exists with this phone:
    a. YES: Creates Supabase session, sets cookies
    b. NO: Returns { needsOnboarding: true, token: "..." }
11. Proxy/middleware on next request:
    - Validates Supabase session cookie
    - Reads app_metadata.role = "patient"
    - Sets x-auth-user-id, x-auth-user-email, x-auth-user-role headers
    - Allows access to /patient/* routes
12. Patient dashboard loads:
    - Server component reads headers → knows user is a patient
    - Fetches patient data from Prisma
    - Renders dashboard with patient-specific sidebar
```

**Admin creates an employee:**

```
1. Admin visits /admin/employees
2. Proxy validates session, sets x-auth-user-role = "admin"
3. Server component reads headers, verifies admin role
4. Admin clicks "Add Employee"
5. Frontend posts to POST /api/admin/employees
6. API route:
    a. requireAdminFromRequest(request) → checks x-auth-user-role
    b. Validates input with Zod employee schema
    c. Checks email conflict across entities
    d. Generates unique employee code (e.g., "E7K3M9X")
    e. Creates Supabase Auth user with employee role
    f. Creates Employee record in Prisma DB
    g. Returns employee data + temporary password
7. Frontend shows credentials dialog
```