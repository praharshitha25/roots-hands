import { BadgeIndianRupee, HandCoins, MessageCircle } from "lucide-react";
import { noMiddlemen } from "@/lib/landingContent";
import MiddlemenDiagram from "./MiddlemenDiagram";
import SectionHeading from "./SectionHeading";
import Stagger from "./Stagger";
import { cardHover, container, section } from "./styles";

const icons = [BadgeIndianRupee, MessageCircle, HandCoins];

export default function NoMiddlemen() {
  return (
    <section id="no-middlemen" aria-labelledby="middlemen-title" className={`${section} bg-landing-white/60`}>
      <div className={container}>
        <SectionHeading id="middlemen-title" title={noMiddlemen.title} />
        <MiddlemenDiagram />
        <Stagger className="mt-14 grid gap-5 md:grid-cols-3" itemClassName="h-full">
          {noMiddlemen.cards.map((item, index) => {
            const Icon = icons[index];
            return (
              <article key={item.title} className={`${cardHover} h-full p-7`}>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-landing-marigold/20 text-landing-orange">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold text-landing-ink">{item.title}</h3>
                <p className="mt-2 leading-7 text-landing-muted">{item.body}</p>
              </article>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
