import { Check } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { heritage, RUPEE } from "@/lib/landingContent";
import { artisans, products } from "@/lib/mockData";
import HeritageCard from "./HeritageCard";
import Reveal from "./Reveal";
import Stagger from "./Stagger";
import { container, h2, lead, section } from "./styles";

export default function Heritage() {
  const product = products.find((p) => p.id === heritage.productId);
  const maker = artisans.find((a) => a.id === product?.artisanId);

  const data = {
    title: heritage.cardTitle,
    maker: maker?.name ?? "",
    price: product ? `${RUPEE}${product.price.toLocaleString("en-IN")}` : "",
    image: product?.images[0] ?? "/images/products/p1-1.webp",
    // origin and maker come from mockData; the rest are landingContent placeholders (no such fields in mockData).
    origin: maker?.state ?? "",
    technique: heritage.placeholders.technique,
    days: heritage.placeholders.days,
    story: heritage.placeholders.story,
  };

  return (
    <section id="heritage" aria-labelledby="heritage-title" className={section}>
      <div className={`${container} grid items-center gap-12 lg:grid-cols-2 lg:gap-16`}>
        <Reveal className="order-2 lg:order-1">
          <HeritageCard {...data} />
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <h2 id="heritage-title" className={h2}>
              {heritage.title}
            </h2>
            <p className={`mt-5 ${lead}`}>{heritage.intro(BRAND.name)}</p>
          </Reveal>
          <Stagger as="ul" className="mt-8 space-y-4">
            {heritage.bullets.map((bullet) => (
              <span key={bullet} className="flex items-start gap-3 text-base font-semibold leading-7 text-landing-ink md:text-lg">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-landing-leaf/10">
                  <Check className="h-4 w-4 text-landing-leaf" aria-hidden />
                </span>
                {bullet}
              </span>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
