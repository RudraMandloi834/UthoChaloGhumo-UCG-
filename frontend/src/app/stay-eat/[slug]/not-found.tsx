import Link from "next/link";
import { BedDouble, Home, UtensilsCrossed } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export default function StayEatNotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-ucg-ivory text-ucg-charcoal">
      <Header savedCount={0} />

      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-lg w-full rounded-3xl border border-ucg-mist bg-card p-8 sm:p-10 text-center space-y-5 shadow-xs">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-ucg-mist text-ucg-teal gap-1">
            <BedDouble className="size-5" aria-hidden="true" />
            <UtensilsCrossed className="size-5" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ucg-teal/75">
              Stay &amp; Eat Guide Not Found
            </p>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-ucg-teal">
              Is jagah ka Stay &amp; Eat guide abhi nahi bana.
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-ucg-charcoal/80">
              This destination guide does not exist yet or the link may have
              changed. Browse all curated stays and food spots on Stay &amp; Eat.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/stay-eat"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-ucg-teal px-5 text-sm font-semibold text-ucg-ivory hover:bg-ucg-teal-dark transition-colors"
            >
              <UtensilsCrossed className="size-4" aria-hidden="true" />
              <span>Explore Stay &amp; Eat</span>
            </Link>
            <Link
              href="/"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-ucg-teal/25 bg-ucg-ivory px-5 text-sm font-medium text-ucg-teal hover:bg-ucg-mist transition-colors"
            >
              <Home className="size-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
