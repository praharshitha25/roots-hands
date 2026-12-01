import Image from "next/image";
import { forBuyers } from "@/lib/landingContent";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Stagger from "./Stagger";
import { cardHover, cardImg, container, section } from "./styles";

export default function ForBuyers() {
  return (
    <section id="buyers" aria-labelledby="buyers-title" className={section}>
      <div className={container}>
        <SectionHeading id="buyers-title" label={forBuyers.label} title={forBuyers.title} intro={forBuyers.intro} />

        <Stagger className="mt-12 grid gap-6 md:mt-16 md:grid-cols-3" itemClassName="h-full">
          {forBuyers.cards.map((item) => (
            <article key={item.title} className={`group ${cardHover} h-full overflow-hidden`}>
              <div className="relative aspect-[4/3] overflow-hidden bg-landing-line">
                <Image src={item.image.src} alt={item.image.alt} fill sizes="(min-width: 1280px) 400px, (min-width: 768px) 33vw, 100vw" className={`object-cover ${cardImg}`} />
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-bold text-landing-ink">{item.title}</h3>
                <p className="mt-2 leading-7 text-landing-muted">{item.body}</p>
              </div>
            </article>
          ))}
        </Stagger>

        <Reveal className="mt-16 md:mt-20">
          <figure className="rounded-3xl border border-landing-line bg-landing-white px-6 py-10 text-center shadow-landing md:px-12 md:py-14">
            <blockquote>
              <p className="font-display text-2xl font-semibold italic leading-snug text-landing-ink md:text-3xl">
                <span className="lp-underline">{forBuyers.quote}</span>
              </p>
            </blockquote>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
