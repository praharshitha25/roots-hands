"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import AppShell from "@/components/AppShell";
import AvatarBubble from "@/components/AvatarBubble";
import ProductCard from "@/components/ProductCard";
import { artisans, products, searchCategories } from "@/lib/mockData";
import { findArtisan } from "@/lib/helpers";
import { useT } from "@/context/LanguageContext";

export default function SearchPage() {
  const { t } = useT();
  const [query, setQuery] = useState<string>("");
  const [category, setCategory] = useState<string>("All");
  const [followingIds, setFollowingIds] = useState<string[]>([]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return products.filter((product) => {
      const artisan = findArtisan(artisans, product.artisanId);
      const categoryMatch = category === "All" || product.category.toLowerCase().includes(category.toLowerCase()) || artisan?.craftType.toLowerCase().includes(category.toLowerCase()) === true;
      const queryMatch =
        normalizedQuery.length === 0 ||
        product.title.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery) ||
        artisan?.name.toLowerCase().includes(normalizedQuery) === true;
      return categoryMatch && queryMatch;
    });
  }, [category, query]);

  return (
    <AppShell>
      <header className="sticky top-0 z-30 border-b border-border bg-background p-4">
        <label className="flex items-center gap-2 rounded-md bg-surface px-3 py-2">
          <Search className="h-5 w-5 text-textSecondary" />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full bg-transparent text-sm outline-none"
            placeholder={t("Search products, artisans, crafts")}
          />
        </label>
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
          {searchCategories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`shrink-0 cursor-pointer rounded-full border px-3 py-2 text-sm font-semibold transition hover:border-primary hover:bg-primaryLight ${
                category === item ? "border-primary bg-primaryLight text-primary" : "border-border text-textSecondary"
              }`}
            >
              {t(item)}
            </button>
          ))}
        </div>
      </header>

      {query.trim().length === 0 && category === "All" ? (
        <section className="p-4">
          <h1 className="text-lg font-bold text-textPrimary">{t("Trending Artisans")}</h1>
          <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto">
            {artisans.map((artisan) => (
              <article key={artisan.id} className="w-36 shrink-0 rounded-md border border-brand-border bg-white p-3 text-center">
                <div className="flex justify-center">
                  <AvatarBubble initials={artisan.avatar} size="lg" ring />
                </div>
                <h2 className="mt-2 truncate text-sm font-bold text-textPrimary">{artisan.name}</h2>
                <p className="truncate text-xs text-textSecondary">{artisan.craftType}</p>
                <button type="button" onClick={() => setFollowingIds((current) => current.includes(artisan.id) ? current.filter((id) => id !== artisan.id) : [...current, artisan.id])} className="mt-3 w-full cursor-pointer rounded-md bg-primaryLight px-3 py-2 text-xs font-semibold text-primary transition hover:bg-sandBrown">
                  {followingIds.includes(artisan.id) ? t("Following") : t("Follow")}
                </button>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 lg:gap-5 lg:p-6">
        {filteredProducts.map((product) => {
          const artisan = findArtisan(artisans, product.artisanId);
          if (!artisan) {
            return null;
          }
          return <ProductCard key={product.id} product={product} artisan={artisan} />;
        })}
      </section>
    </AppShell>
  );
}




