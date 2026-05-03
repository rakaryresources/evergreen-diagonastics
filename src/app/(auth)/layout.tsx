import Link from "next/link"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-svh bg-muted/30">
      <header className="border-b bg-background px-6 py-5">
        <Link href="/" className="text-lg font-bold tracking-wider no-underline">
          Evergreen Diagnostic
        </Link>
      </header>
      <main className="flex min-h-[calc(100svh-73px)] w-full items-center justify-center p-6 md:p-10">
        {children}
      </main>
    </div>
  )
}
