import { Check } from "lucide-react";
import { aiGuide } from "@/lib/landingContent";
import ChatDemo from "./ChatDemo";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { container, section } from "./styles";

export default function AiGuide() {
  return (
    <section id="ai-guide" aria-labelledby="ai-guide-title" className={`${section} bg-landing-indigo text-landing-white`}>
      <div className={`${container} grid items-center gap-12 lg:grid-cols-2 lg:gap-16`}>
        <div>
          <SectionHeading id="ai-guide-title" title={aiGuide.title} intro={aiGuide.intro} align="left" tone="dark" />
          <Reveal delay={120}>
            <ul className="mt-8 flex flex-wrap gap-3">
              {aiGuide.chips.map((chip) => (
                <li key={chip} className="inline-flex items-center gap-2 rounded-full border border-landing-white/25 bg-landing-white/10 px-4 py-2 text-sm font-semibold text-landing-white">
                  <Check className="h-4 w-4 text-landing-marigold" aria-hidden />
                  {chip}
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-lg text-sm leading-6 text-landing-white/85">{aiGuide.shopperLine}</p>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <ChatDemo />
        </Reveal>
      </div>
    </section>
  );
}
