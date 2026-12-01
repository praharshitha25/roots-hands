import { Globe, Languages as LanguagesIcon, Mic } from "lucide-react";
import { languages } from "@/lib/landingContent";
import PhoneMockup from "./PhoneMockup";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Stagger from "./Stagger";
import { cardHover, container, section } from "./styles";

const icons = [LanguagesIcon, Mic, Globe];

export default function Languages() {
  return (
    <section id="languages" aria-labelledby="languages-title" className={`${section} bg-landing-white/60`}>
      <div className={container}>
        <SectionHeading id="languages-title" title={languages.title} />
        <div className="mt-12 grid items-center gap-12 md:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <Reveal>
            <PhoneMockup />
          </Reveal>
          <Stagger className="grid gap-5">
            {languages.cards.map((item, index) => {
              const Icon = icons[index];
              return (
                <article key={item.title} className={`${cardHover} flex gap-5 p-6`}>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-landing-marigold/20 text-landing-orange">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <span>
                    <h3 className="font-display text-xl font-bold text-landing-ink md:text-2xl">{item.title}</h3>
                    <p className="mt-1.5 leading-7 text-landing-muted">{item.body}</p>
                  </span>
                </article>
              );
            })}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
