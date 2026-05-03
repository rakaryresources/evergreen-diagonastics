import Link from "next/link"

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-svh">
      <header className="border-b px-6 py-5">
        <Link href="/" className="text-lg font-bold tracking-wider no-underline">
          Evergreen Diagnostic
        </Link>
      </header>
      <main>{children}</main>
    </div>
  )
}
