import Link from "next/link";
import { UcgLogo } from "@/components/brand/UcgLogo";
import { BRAND_INFO, FOOTER_LINK_GROUPS } from "@/data/homepage";

export function Footer() {
  return (
    <footer
      id="footer-info"
      className="bg-ucg-teal text-ucg-ivory border-t border-ucg-teal-dark"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-[calc(7rem+env(safe-area-inset-bottom))] sm:pt-16 md:pb-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <UcgLogo variant="light" href="/" />
            <p className="font-heading text-lg sm:text-xl font-semibold text-ucg-champagne pt-1">
              {BRAND_INFO.tagline}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-ucg-ivory/75">
              Thoughtful travel discovery for India — built to help you pick a
              vibe, plan around real weekends, and go explore without the usual
              overwhelm.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {FOOTER_LINK_GROUPS.map((group) => (
              <div key={group.heading}>
                <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-ucg-champagne/90">
                  {group.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-ucg-ivory/80 hover:text-ucg-champagne transition-colors focus-visible:outline-none focus-visible:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-ucg-champagne/90">
                Phase 1 Preview
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ucg-ivory/75">
                {BRAND_INFO.domain} — Brand foundation &amp; homepage showcase.
                Trip builder, live listings &amp; member profiles launch in
                upcoming phases.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-ucg-ivory/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ucg-ivory/65">
          <p>
            © 2026 {BRAND_INFO.name} ({BRAND_INFO.domain}). All rights reserved.
          </p>
          <p>
            Photography sourced with attribution from Wikimedia Commons.
          </p>
        </div>
      </div>
    </footer>
  );
}
