import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center text-center">
        <p className="font-display text-7xl font-semibold text-link">404</p>
        <h1 className="text-h2 mt-4 font-display">This card doesn&rsquo;t exist.</h1>
        <p className="mt-3 max-w-md text-muted-foreground">
          The page you&rsquo;re looking for may have been moved or never existed.
          Let&rsquo;s get you back to studying.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className={buttonVariants({ variant: "primary", size: "lg" })}>
            Back home
          </Link>
          <Link href="/features" className={buttonVariants({ variant: "outline", size: "lg" })}>
            Explore features
          </Link>
        </div>
      </div>
    </section>
  );
}
