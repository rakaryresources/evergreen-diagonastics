# Evergreen Design System

> This document defines the visual language, component patterns, and code conventions used across the Evergreen application. Both the **Dashboard** (shadcn/ui) and the **Public Frontend** must follow these rules to stay consistent.

---

## 1. Philosophy

- **Clean, clinical, and trustworthy.** This is a healthcare / diagnostic platform.
- **Minimal shadows, subtle borders.** The dashboard uses `ring-1` borders, not heavy drop-shadows.
- **Neutral-first palette.** Color is used purposefully — primarily for focus states, badges, and the emerald brand accent.
- **Compact density.** UI is information-dense but breathable. Default padding is small, font sizes are readable but not oversized.

---

## 2. Technology Stack

| Layer | Choice |
|-------|--------|
| UI primitives | Base UI (via shadcn `base-nova` style) |
| Styling | Tailwind CSS v4 (`@import "tailwindcss"`) |
| Color system | CSS Variables (OKLCH in `:root`) |
| Icons | `lucide-react` |
| Font | `Segoe UI`, `-apple-system`, `BlinkMacSystemFont`, `"Helvetica Neue"`, `sans-serif` |

---

## 3. Color Tokens

Use **CSS variables** (Tailwind maps them automatically). Do **not** hardcode hex values except for the emerald brand accent.

### 3.1 Core Tokens

| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| `--background` | `oklch(1 0 0)` (white) | `oklch(0.145 0 0)` | Page background |
| `--foreground` | `oklch(0.145 0 0)` (near-black) | `oklch(0.985 0 0)` | Primary text |
| `--card` | `oklch(1 0 0)` (white) | `oklch(0.205 0 0)` | Card surfaces |
| `--card-foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` | Text on cards |
| `--popover` | `oklch(1 0 0)` | `oklch(0.205 0 0)` | Dropdown / popover bg |
| `--popover-foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` | Text in popovers |
| `--primary` | `oklch(0.205 0 0)` (dark gray) | `oklch(0.922 0 0)` | Primary buttons, active nav |
| `--primary-foreground` | `oklch(0.985 0 0)` (white) | `oklch(0.205 0 0)` | Text on primary bg |
| `--secondary` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` | Secondary buttons |
| `--secondary-foreground` | `oklch(0.205 0 0)` | `oklch(0.985 0 0)` | Text on secondary |
| `--muted` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` | Muted backgrounds |
| `--muted-foreground` | `oklch(0.556 0 0)` | `oklch(0.708 0 0)` | Placeholder, secondary text |
| `--border` | `oklch(0.922 0 0)` | `oklch(1 0 0 / 10%)` | Borders, dividers |
| `--input` | `oklch(0.922 0 0)` | `oklch(1 0 0 / 15%)` | Input borders |
| `--ring` | `oklch(0.708 0 0)` | `oklch(0.556 0 0)` | Focus rings |
| `--destructive` | `oklch(0.577 0.245 27.325)` | `oklch(0.704 0.191 22.216)` | Errors, danger |

### 3.2 Brand Accent (Emerald)

Used sparingly for CTAs, badges, hover highlights, and the logo.

| Name | Hex | Tailwind approx | Usage |
|------|-----|-----------------|-------|
| Brand 50 | `#E2F7EB` | `bg-emerald-50` | Light button fills |
| Brand 100 | `#d5f4e1` | — | Hover state for light buttons |
| Brand 600 | `#059669` | `bg-emerald-600` | Primary emerald actions |
| Brand 700 | `#047857` | `hover:bg-emerald-700` | Hover states |
| Brand 950 | `#0A3A2E` | `text-emerald-950` | Deep forest text / dark hero bg |
| Accent Mint | `#00E599` | — | Hero highlight text only |

> **Rule:** Do not introduce new arbitrary colors. Stick to the CSS variable palette + the emerald brand scale above.

---

## 4. Typography

### 4.1 Scale

| Token | Size | Line Height | Weight | Usage |
|-------|------|-------------|--------|-------|
| `text-xs` | 12px | 1rem | 500 | Badges, captions, metadata |
| `text-sm` | 14px | 1.25rem | 400 / 500 | **Body text default**, table text, descriptions, nav links |
| `text-base` | 16px | 1.5rem | 500 | Card titles, dialog titles |
| `text-lg` | 18px | 1.75rem | 600 | Section headings |
| `text-xl` | 20px | — | 700 | — |
| `text-2xl` | 24px | — | 700 / bold | Page headings (`tracking-tight`) |
| `text-3xl` | 30px | — | 800 | Large marketing headings |
| `text-4xl` | 36px | — | 800 | Hero headlines |

### 4.2 Rules

- **Default body size is `text-sm` (14px).** The dashboard never uses `text-xs` as body text.
- **Never use arbitrary text sizes** like `text-[9px]`, `text-[10px]`, `text-[11px]`. Use `text-xs` instead.
- **Page titles:** `text-2xl font-bold tracking-tight`
- **Section titles:** `text-lg font-semibold` or `text-base font-medium`
- **Descriptions / subtitles:** `text-sm text-muted-foreground`
- **Headings use `tracking-tight`** for a modern compact feel.

---

## 5. Border Radius

The system radius is `--radius: 0.625rem` (**10px**).

| Tailwind class | Value | Usage |
|----------------|-------|-------|
| `rounded-sm` | 6px | Tiny chips |
| `rounded-md` | 8px | Small tags |
| `rounded-lg` | **10px** | **Default for buttons, inputs, alerts** |
| `rounded-xl` | 14px | **Cards, dialogs, popovers** |
| `rounded-2xl` | 18px | Large marketing cards |
| `rounded-3xl` | 24px | Hero containers only |
| `rounded-4xl` | 32px | Pills, badges |
| `rounded-full` | 9999px | Avatars, icon-only buttons |

### 5.1 Rules

- **Buttons:** `rounded-lg` (10px) by default.
- **Cards:** `rounded-xl` (14px).
- **Inputs:** `rounded-lg` (10px).
- **Dialogs / dropdowns:** `rounded-xl` (14px).
- **Hero containers:** `rounded-3xl` (24px) is acceptable because it's a singular hero block, but do not use it for standard cards.
- **Avoid `rounded-[2.5rem]`** and other arbitrary radius values. Use the scale above.

---

## 6. Shadows & Borders

### 6.1 Philosophy

**Subtle and flat.** The dashboard avoids heavy shadows. It prefers `ring-1` (thin outline) over `shadow-lg`.

### 6.2 Allowed Patterns

| Pattern | Class | Usage |
|---------|-------|-------|
| Subtle ring | `ring-1 ring-foreground/10` | Cards, dialogs |
| Border | `border border-border` | Outlined buttons, inputs |
| Hover shadow | `hover:shadow-sm` | Cards on hover (frontend only) |
| Focus ring | `focus-visible:ring-3 focus-visible:ring-ring/50` | Inputs, buttons |

### 6.3 Avoid

- `shadow-md`, `shadow-lg`, `shadow-xl` on static elements.
- `shadow-2xl` entirely.
- Colored shadows like `shadow-emerald-600/10` except for the **Hero CTA glow**.

---

## 7. Spacing

### 7.1 Common Patterns

| Context | Value |
|---------|-------|
| Dashboard page padding | `p-6` |
| Card internal padding | `px-4 py-4` (default) or `px-3 py-3` (sm) |
| Card header bottom padding | `pb-2` / `pb-4` |
| Form input height | `h-8` (32px) |
| Button height (default) | `h-8` (32px) |
| Button height (sm) | `h-7` (28px) |
| Button height (lg) | `h-9` (36px) |
| Navbar height | `h-14` (56px) |
| Gap between cards | `gap-4` |
| Gap between page sections | `gap-6` / `space-y-6` |

### 7.2 Container

- Max width: `max-w-7xl` (80rem / 1280px)
- Horizontal padding: `px-6 md:px-8`

---

## 8. Iconography

- **Library:** `lucide-react`
- **Default icon size:** `size-4` (16px)
- **Navbar icons:** `size-[18px]` or `size-5` (20px)
- **Sidebar icons:** Default Lucide size (usually 24px, container scales them)
- **Button icons:** `size-4` inside buttons
- **Avoid:** Arbitrary sizes like `h-4.5 w-4.5`. Use `size-4`, `size-[18px]`, or `size-5`.

---

## 9. Component Patterns

### 9.1 Button

```tsx
// Primary action
<Button>Save</Button>

// Secondary / outline
<Button variant="outline">Cancel</Button>

// Ghost (icon-only nav)
<Button variant="ghost" size="icon"><Settings className="size-4" /></Button>

// Small
<Button size="sm">Filter</Button>
```

**Rules:**
- Default size is `h-8` with `text-sm font-medium`.
- Use `rounded-lg` (built into the Button component).
- Do not create one-off styled `<button>` elements. Use the `Button` component or match its classes exactly.

### 9.2 Card

```tsx
<Card>
  <CardHeader className="flex flex-row items-center justify-between pb-2">
    <CardTitle className="text-sm font-medium">Title</CardTitle>
    <Icon className="size-4 text-muted-foreground" />
  </CardHeader>
  <CardContent>
    <div className="text-2xl font-bold">{value}</div>
  </CardContent>
</Card>
```

**Rules:**
- `rounded-xl` (built in).
- Uses `ring-1 ring-foreground/10` for border.
- Card title is `text-sm font-medium` for stat cards, `text-base font-medium` for content cards.

### 9.3 Input

```tsx
<Input placeholder="Search..." className="h-8" />
```

**Rules:**
- Height: `h-8`
- Radius: `rounded-lg`
- Background: transparent (`bg-transparent`) or `bg-muted/50` for search fields.

### 9.4 Badge

```tsx
<Badge>New</Badge>
<Badge variant="secondary">Draft</Badge>
<Badge variant="outline">External</Badge>
```

**Rules:**
- Pill shape (`rounded-4xl`).
- `text-xs font-medium`.
- Height: `h-5`.

### 9.5 Table

```tsx
<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>Data</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

**Rules:**
- `text-sm`
- Row height: `h-10` for header cells.
- Padding: `p-2` cells, `px-2` heads.
- Borders: `border-b` on rows.

---

## 10. Frontend-Specific Rules (Public Pages)

The public marketing site must feel like the **same product** as the dashboard.

### 10.1 Header / Nav

- Background: `bg-white` (not transparent over hero).
- Height: `h-14` or `h-16` — close to dashboard navbar (`h-14`).
- Logo text: `text-lg font-bold tracking-tight`
- Nav links: `text-sm font-medium text-muted-foreground hover:text-foreground`
- Active / hover state: `text-foreground`
- CTA button: Use the `Button` component with `variant="default"` or the emerald brand fill.
- Dropdowns: `rounded-xl` with `ring-1 ring-foreground/10` (match Dialog / Card style).

### 10.2 Hero Section

- The deep forest green (`#0B3A2E`) hero container is a brand exception allowed **only** in the hero.
- Radius: `rounded-3xl` (24px) max.
- Headline: `text-4xl md:text-5xl font-bold tracking-tight` (not `font-extrabold` everywhere).
- Subtext: `text-sm md:text-base text-muted-foreground` (use opacity for light-on-dark: `text-white/70`).
- Input + CTA row: Use standard `Input` and `Button` styling where possible, or match their heights (`h-8` / `h-9`) and radii (`rounded-lg`).

### 10.3 Feature Cards

- Use the `Card` component where possible.
- If custom cards are needed:
  - Radius: `rounded-xl` (14px) — **not** `rounded-3xl`.
  - Border: `border border-border` or `ring-1 ring-foreground/10`.
  - Background: `bg-card` or `bg-muted/50`.
  - Padding: `p-6` (24px).
  - Title: `text-base font-semibold`
  - Body: `text-sm text-muted-foreground`
- **Avoid:** `rounded-[2.5rem]`, arbitrary font sizes, heavy drop-shadows.

### 10.4 Marketing Sections

- Section spacing: `py-16 md:py-24` (not huge asymmetric gaps).
- Container: `max-w-7xl mx-auto px-6 md:px-8`.
- Stats numbers: `text-3xl md:text-4xl font-bold tracking-tight`.
- Stat labels: `text-sm text-muted-foreground`.

---

## 11. Dark Mode

The dashboard supports dark mode via `next-themes`. Public pages should respect this:

- Use `text-foreground`, `bg-background`, `border-border` instead of hardcoded neutrals.
- Hero section is an exception (it has its own dark container), but everything outside the hero should use the token system.
- If a public page does not implement full dark mode yet, at least avoid hardcoding `text-neutral-900` on backgrounds that should switch. Use `text-foreground`.

---

## 12. Quick Reference: "If you're building X, do Y"

| Building | Do this |
|----------|---------|
| **Nav link** | `text-sm font-medium text-muted-foreground hover:text-foreground` |
| **Page title** | `text-2xl font-bold tracking-tight` |
| **Section title** | `text-lg font-semibold` or `text-base font-medium` |
| **Card** | Use `<Card>`, gets `rounded-xl ring-1` automatically |
| **Button** | Use `<Button>`, gets `rounded-lg h-8 text-sm` automatically |
| **Input** | Use `<Input>`, gets `rounded-lg h-8` automatically |
| **Badge** | Use `<Badge>`, gets `rounded-4xl text-xs` automatically |
| **Icon** | `size-4` default, `size-5` for nav, `size-[18px]` for navbar actions |
| **Container** | `max-w-7xl mx-auto px-6 md:px-8` |
| **Border** | `border-border` or `ring-1 ring-foreground/10` |
| **Shadow** | Prefer `shadow-sm` max, or no shadow. Never `shadow-xl` on static UI. |
| **Radius on marketing cards** | `rounded-xl` (14px). Reserve `rounded-3xl` for hero only. |

---

## 13. File Location

- UI primitives: `src/components/ui/*`
- Dashboard layout: `src/components/dashboard/dashboard-layout.tsx`
- Public layout: `src/app/(public)/layout.tsx`
- Global styles: `src/app/globals.css`
- This document: `DESIGN_SYSTEM.md` (project root)

---

*Last updated: May 2026*
