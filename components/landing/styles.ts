// Shared landing-page class strings (cards, buttons, section spacing).

export const container = "mx-auto max-w-7xl px-5 md:px-8";
export const section = "scroll-mt-24 py-20 md:py-28";

export const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-saffron focus-visible:ring-offset-2 focus-visible:ring-offset-landing-cream";

export const card = "rounded-3xl border border-landing-line bg-landing-white shadow-landing";

/** Card with hover lift + saffron border glow; pair with `group` and lp-card-img on the inner image. */
export const cardHover = `${card} transition duration-200 ease-out hover:-translate-y-1 hover:border-landing-saffron hover:shadow-landing-glow`;

export const cardImg = "transition-transform duration-200 ease-out group-hover:scale-105";

export const primaryButton = `inline-flex items-center justify-center gap-2 rounded-full bg-landing-saffron px-6 py-3 font-bold text-landing-white transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-landing-clay active:bg-landing-clay ${focusRing}`;

export const eyebrowLabel = "text-xs font-bold uppercase tracking-[0.18em] text-landing-saffron";

export const h2 = "font-display text-3xl font-bold leading-tight text-landing-ink md:text-5xl";

export const lead = "text-base leading-7 text-landing-muted md:text-lg md:leading-8";
