import Link from "next/link"

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-svh">
      <header className="border-b px-6 py-5 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold tracking-wider no-underline">
          Evergreen Diagnostic
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/login/employee" className="text-muted-foreground hover:text-foreground transition-colors">
            Employee Login
          </Link>
          <Link href="/login/user" className="text-muted-foreground hover:text-foreground transition-colors">
            User Login
          </Link>
          <Link href="/login/admin" className="text-muted-foreground hover:text-foreground transition-colors">
            Admin Login
          </Link>
          <Link href="/login/b2b" className="text-muted-foreground hover:text-foreground transition-colors">
            B2B Login
          </Link>
        </nav>
      </header>
      <main>{children}</main>
    </div>
  )
}
