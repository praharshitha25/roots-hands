import Reveal from "./Reveal";
import { eyebrowLabel, h2, lead } from "./styles";

interface SectionHeadingProps {
  id: string;
  title: string;
  label?: string;
  intro?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}

export default function SectionHeading({ id, title, label, intro, align = "center", tone = "light" }: SectionHeadingProps) {
  const centered = align === "center";
  const dark = tone === "dark";
  return (
    <Reveal className={`${centered ? "mx-auto text-center" : ""} max-w-3xl`}>
      {label ? <p className={dark ? "text-xs font-bold uppercase tracking-[0.18em] text-landing-marigold" : eyebrowLabel}>{label}</p> : null}
      <h2 id={id} className={`${label ? "mt-3" : ""} ${h2} ${dark ? "!text-landing-white" : ""}`}>
        {title}
      </h2>
      {intro ? <p className={`mt-5 ${lead} ${dark ? "!text-landing-white/85" : ""}`}>{intro}</p> : null}
    </Reveal>
  );
}
