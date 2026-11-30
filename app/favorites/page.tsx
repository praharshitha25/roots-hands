"use client";

import AppShell from "@/components/AppShell";
import { useT } from "@/context/LanguageContext";
import ProductCard from "@/components/ProductCard";
import { artisans, products } from "@/lib/mockData";
import { findArtisan } from "@/lib/helpers";

export default function FavoritesPage() {
  const { t } = useT();
  return (
    <AppShell>
      <section className="p-4">
        <h1 className="text-2xl font-bold text-textPrimary">{t("Favorites")}</h1>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 lg:gap-5">
          {products.slice(0, 4).map((product) => {
            const artisan = findArtisan(artisans, product.artisanId);
            if (!artisan) {
              return null;
            }
            return <ProductCard key={product.id} product={product} artisan={artisan} />;
          })}
        </div>
      </section>
    </AppShell>
  );
}




