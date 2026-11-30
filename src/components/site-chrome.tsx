import Link from "next/link";
import { Logo, buttonStyles } from "./ui";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-5 py-4">
      <Link href="/" aria-label="DAYMAKER home">
        <Logo />
      </Link>
      <nav aria-label="Main" className="flex items-center gap-1 whitespace-nowrap text-sm font-semibold">
        <Link href="/tools/before-after-video" className="hidden rounded-xl px-3 py-2.5 hover:bg-white sm:block">
          Free video tool
        </Link>
        <Link href="/login" className="rounded-xl px-3 py-2.5 hover:bg-white">
          Sign in
        </Link>
        <Link href="/login" className={`${buttonStyles.primary} min-h-11 px-4 text-sm`}>
          <span className="sm:hidden">Start free</span>
          <span className="hidden sm:inline">Get your free page</span>
        </Link>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line/60">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm text-muted">
        <span>© {new Date().getFullYear()} DAYMAKER</span>
        <nav aria-label="Legal" className="flex gap-4">
          <Link href="/tools/before-after-video" className="hover:text-ink">
            Free video tool
          </Link>
          <Link href="/pricing" className="hover:text-ink">
            Pricing
          </Link>
          <Link href="/privacy" className="hover:text-ink">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-ink">
            Terms
          </Link>
        </nav>
      </div>
    </footer>
  );
}
