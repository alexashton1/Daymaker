import Link from "next/link";
import { Logo } from "@/components/ui";
import { getMyBusiness } from "@/lib/data";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const business = await getMyBusiness();
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <header className="sticky top-0 z-10 border-b border-line/60 bg-mist/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3 px-5 py-3">
          <Link href="/app" aria-label="Dashboard">
            <Logo />
          </Link>
          <nav aria-label="Account" className="flex items-center text-sm font-semibold whitespace-nowrap">
            {business ? (
              <>
                <Link href={`/${business.slug}`} className="rounded-xl px-2 py-2.5 hover:bg-white sm:px-3" target="_blank">
                  My page
                </Link>
                <Link href="/app/settings" className="rounded-xl px-2 py-2.5 hover:bg-white sm:px-3">
                  Settings
                </Link>
              </>
            ) : null}
            <form action="/auth/signout" method="post">
              <button className="rounded-xl px-2 py-2.5 hover:bg-white sm:px-3" type="submit">
                Sign out
              </button>
            </form>
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 pb-16 pt-6">{children}</main>
    </div>
  );
}
