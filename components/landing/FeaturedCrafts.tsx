import { featured, RUPEE } from "@/lib/landingContent";
import { artisans, products } from "@/lib/mockData";
import CraftCarousel, { type CarouselItem } from "./CraftCarousel";
import SectionHeading from "./SectionHeading";
import { container, section } from "./styles";

export default function FeaturedCrafts() {
  const items: CarouselItem[] = featured.productIds.flatMap((id) => {
    const product = products.find((p) => p.id === id);
    const maker = artisans.find((a) => a.id === product?.artisanId);
    if (!product || !maker) return [];
    return [
      {
        id: product.id,
        title: product.title,
        image: product.images[0],
        maker: maker.name,
        craft: maker.craftType,
        price: `${RUPEE}${product.price.toLocaleString("en-IN")}`,
      },
    ];
  });

  return (
    <section id="featured" aria-labelledby="featured-title" className={section}>
      <div className={container}>
        <SectionHeading id="featured-title" title={featured.title} />
        <CraftCarousel items={items} />
      </div>
    </section>
  );
}
