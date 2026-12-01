import { hero, ROUTES } from "@/lib/landingContent";
import DoorCard from "./DoorCard";
import HeroCollage from "./HeroCollage";
import HeroHeadline from "./HeroHeadline";

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="lp-print scroll-mt-24 -mt-16 pt-16 md:-mt-20 md:pt-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-12 pt-10 md:px-8 md:pb-16 md:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div>
          <p className="inline-flex rounded-full border border-landing-line bg-landing-white/80 px-4 py-1.5 text-xs font-semibold text-landing-clay sm:text-sm">
            {hero.eyebrow}
          </p>
          <HeroHeadline />
          <p className="mt-5 max-w-xl text-base leading-7 text-landing-muted md:text-lg md:leading-8">{hero.subhead}</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <DoorCard href={ROUTES.artisanSignup} title={hero.doors.artisan.title} line={hero.doors.artisan.line} icon="palette" tone="saffron" />
            <DoorCard href={ROUTES.consumerSignup} title={hero.doors.shopper.title} line={hero.doors.shopper.line} icon="bag" tone="marigold" />
          </div>
        </div>

        <HeroCollage />
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-14 md:px-8 md:pb-20">
        <ul className="flex flex-wrap justify-center gap-3 lg:justify-start" aria-label="Our promise">
          {hero.promises.map((promise) => (
            <li key={promise} className="rounded-full border border-landing-line bg-landing-white px-5 py-2 text-sm font-semibold text-landing-ink shadow-landing">
              {promise}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
