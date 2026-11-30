import Link from "next/link";
import { buttonStyles, Logo } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-5 py-16">
      <Logo />
      <h1 className="mt-8 font-display text-4xl font-extrabold">We can&apos;t find that page</h1>
      <p className="mt-2 text-muted">The link may be wrong, or the page may have moved.</p>
      <Link href="/" className={`${buttonStyles.primary} mt-6`}>
        Go to the home page
      </Link>
    </main>
  );
}
