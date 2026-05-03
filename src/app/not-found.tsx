import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFoundPage() {
  return (
    <div className="flex min-h-svh items-center justify-center p-6">
      <div className="flex flex-col items-center gap-6 text-center">
        <div className="space-y-2">
          <p className="text-6xl font-bold tracking-tighter text-muted-foreground/30">
            404
          </p>
          <h1 className="text-2xl font-semibold tracking-tight">Page not found</h1>
          <p className="text-sm text-muted-foreground max-w-sm">
            The page you are looking for does not exist or has been moved.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/" className="inline-flex h-8 items-center justify-center rounded-lg border border-border bg-background px-2.5 text-sm font-medium text-foreground hover:bg-muted transition-colors">
            Go home
          </Link>
          <Link href="/login" className="inline-flex h-8 items-center justify-center rounded-lg border border-transparent bg-primary px-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/80 transition-colors">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  )
}
