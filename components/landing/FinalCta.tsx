import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { finalCta, ROUTES } from "@/lib/landingContent";
import Reveal from "./Reveal";

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-white focus-visible:ring-offset-2 focus-visible:ring-offset-landing-saffron";

export default function FinalCta() {
  return (
    <section
      id="join"
      aria-labelledby="cta-title"
      // Saffron base; orange only as a bottom-right glow so all white text sits on saffron (>= 4.5:1).
      className="lp-print-light scroll-mt-24 bg-landing-saffron bg-[radial-gradient(110%_130%_at_100%_100%,#EA6A1F_0%,rgba(234,106,31,0)_42%)] py-20 text-landing-white md:py-28"
    >
      <Reveal className="mx-auto max-w-4xl px-5 text-center md:px-8">
        <h2 id="cta-title" className="font-display text-3xl font-bold leading-tight md:text-5xl">
          {finalCta.title}
        </h2>
        <div className="mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
          <Link
            href={ROUTES.artisanSignup}
            className={`inline-flex items-center justify-center gap-2 rounded-full bg-landing-white px-7 py-3.5 font-bold text-landing-saffron transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-landing-cream hover:text-landing-clay ${focus}`}
          >
            {finalCta.artisan}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link
            href={ROUTES.consumerSignup}
            className={`inline-flex items-center justify-center gap-2 rounded-full border-2 border-landing-white px-7 py-3 font-bold text-landing-white transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-landing-white/10 ${focus}`}
          >
            {finalCta.shopper}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <p className="mt-8 text-sm font-medium text-landing-white">
          <NoteWithScripts />
        </p>
      </Reveal>
    </section>
  );
}

/** Renders the Telugu/Hindi words in the note with the right lang attributes. */
function NoteWithScripts() {
  const parts = finalCta.note.split(/([\u0C00-\u0C7F]+|[\u0900-\u097F]+)/);
  return (
    <>
      {parts.map((part, i) =>
        /[\u0C00-\u0C7F]/.test(part) ? (
          <span key={i} lang="te">
            {part}
          </span>
        ) : /[\u0900-\u097F]/.test(part) ? (
          <span key={i} lang="hi">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}
