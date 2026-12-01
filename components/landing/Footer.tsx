import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import CraftLogo from "@/components/CraftLogo";
import { BRAND } from "@/lib/brand";
import { footer } from "@/lib/landingContent";

const link =
  "rounded text-sm text-landing-cream/80 transition-colors hover:text-landing-marigold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-marigold focus-visible:ring-offset-2 focus-visible:ring-offset-landing-ink";

const langOf = (chip: string) => (/[\u0C00-\u0C7F]/.test(chip) ? "te" : /[\u0900-\u097F]/.test(chip) ? "hi" : "en");

export default function Footer() {
  const hasCredits = existsSync(join(process.cwd(), "public", "images", "CREDITS.md"));
  const year = new Date().getFullYear();

  return (
    <footer className="bg-landing-ink text-landing-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-8 md:py-16">
        <div>
          <div className="flex items-center gap-2.5">
            <CraftLogo size="sm" showText={false} />
            <span className="font-display text-xl font-bold">{BRAND.name}</span>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-6 text-landing-cream/80">{footer.tagline}</p>
          <div aria-hidden className="mt-5 inline-flex rounded-full border border-landing-cream/25 p-1 text-xs font-bold">
            {footer.langChips.map((chip, i) => (
              <span key={chip} lang={langOf(chip)} className={`rounded-full px-3 py-1 ${i === 0 ? "bg-landing-cream text-landing-ink" : "text-landing-cream/80"}`}>
                {chip}
              </span>
            ))}
          </div>
        </div>

        {footer.columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="font-display text-base font-bold text-landing-cream">{column.title}</h2>
            <ul className="mt-4 space-y-3">
              {column.links.map((item) => (
                <li key={item.label}>
                  {item.href.startsWith("#") ? (
                    <a href={item.href} className={link}>
                      {item.label}
                    </a>
                  ) : (
                    <Link href={item.href} className={link}>
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <nav aria-label={footer.company.title}>
          <h2 className="font-display text-base font-bold text-landing-cream">{footer.company.title}</h2>
          <ul className="mt-4 space-y-3">
            <li>
              <a href="#top" className={link}>
                {footer.company.about}
              </a>
            </li>
            <li>
              <a href={`mailto:${BRAND.supportEmail}`} className={link}>
                {footer.company.contact}
              </a>
            </li>
            {hasCredits ? (
              <li>
                <a href="/images/CREDITS.md" className={link}>
                  {footer.company.credits}
                </a>
              </li>
            ) : null}
          </ul>
        </nav>
      </div>
      <div className="border-t border-landing-cream/15">
        <p className="mx-auto max-w-7xl px-5 py-6 text-sm text-landing-cream/80 md:px-8">
          &copy; {year} {BRAND.name}
        </p>
      </div>
    </footer>
  );
}
