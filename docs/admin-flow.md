# Admin Flow (Credentials Login)

## Flow Diagram

```mermaid
flowchart TD
	A[Bootstrap admin (one-time)] --> B{ADMIN_BOOTSTRAP_KEY valid?}
	B -- No --> C[Return 403]
	B -- Yes --> D[Create Supabase auth user
role=super_admin]
	D --> E[Create Admin profile in Prisma
adminCode, name, phone, email, userId]
	E --> F[Admin can sign in]

	F --> G[POST /api/auth/password/login
email + password + role=admin]
	G --> H[Supabase signInWithPassword]
	H --> I{user app_metadata.role
admin or super_admin?}
	I -- No --> J[Return 403]
	I -- Yes --> K[Set auth cookies + redirect /admin]

	K --> L[Admin calls /api/admin/* routes]
	L --> M[requireAdminFromRequest]
	M --> N[Allowed: admin + super_admin]
```

## Why We Store Admin Records

We store a separate `Admin` profile in Prisma even though login uses Supabase credentials because:

- Operational identity: Admins approve employees and create branches, which needs a persistent domain record.
- Auditability: Actions are tied to a real admin profile with stable IDs and metadata.
- Role resolution: `resolveProfile()` maps a Supabase user to the correct app profile (`Admin`, `Employee`, etc.).
- Business data: Admin details (name, phone, adminCode) are not part of Supabase auth metadata.
- Separation of concerns: Supabase stores credentials + session, Prisma stores domain data.

## Key References

- Bootstrap route: [src/app/api/admin/bootstrap/route.ts](src/app/api/admin/bootstrap/route.ts)
- Admin login route: [src/app/api/auth/password/login/route.ts](src/app/api/auth/password/login/route.ts)
- RBAC helpers: [src/lib/auth/rbac.ts](src/lib/auth/rbac.ts)
- Admin model: [prisma/schema.prisma](prisma/schema.prisma)
