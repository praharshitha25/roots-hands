"use client";
import Link from "next/link";
import { Pencil, ShoppingBag, Star, Trash2 } from "lucide-react";
import PlaceholderMedia from "@/components/PlaceholderMedia";
import type { Artisan, Product } from "@/lib/mockData";
import { useT } from "@/context/LanguageContext";

interface ProductCardProps {
  product: Product;
  artisan: Artisan;
  variant?: "grid" | "list";
  status?: "Published" | "Draft";
  onEdit?: () => void;
  onDelete?: () => void;
  onQuickAdd?: () => void;
}

export default function ProductCard({ product, artisan, variant = "grid", status = "Published", onEdit, onDelete, onQuickAdd }: ProductCardProps) {
  const { t } = useT();
  if (variant === "list") {
    return (
      <article className="flex overflow-hidden rounded-md border border-brand-border bg-white">
        <Link href={`/product/${product.id}`} className="h-24 w-24 shrink-0 cursor-pointer overflow-hidden hover:opacity-85">
          <PlaceholderMedia label={product.title} ratio="square" tone="clay" src={product.images[0]} />
        </Link>
        <div className="min-w-0 flex-1 p-3">
          <div className="flex items-start justify-between gap-2">
            <Link href={`/product/${product.id}`} className="min-w-0 flex-1 cursor-pointer hover:text-primary">
              <h3 className="truncate text-sm font-bold">{product.title}</h3>
              <p className="mt-1 font-bold text-primary">{"\u20B9"}{product.price.toLocaleString("en-IN")}</p>
              <span className={`mt-2 inline-block rounded-full px-2 py-1 text-[10px] font-bold bg-brand-terracotta text-white`}>
                {t(status)}
              </span>
            </Link>
            <div className="flex items-center gap-1">
              {onEdit ? (
                <button type="button" onClick={onEdit} aria-label={t("Edit {title}", { title: product.title })} className="h-9 cursor-pointer rounded-md p-2 text-textSecondary hover:bg-primaryLight hover:text-primary">
                  <Pencil className="h-4 w-4" />
                </button>
              ) : null}
              {onDelete ? (
                <button type="button" onClick={onDelete} aria-label={t("Delete {title}", { title: product.title })} className="h-9 cursor-pointer rounded-md p-2 text-red-500 hover:bg-red-50">
                  <Trash2 className="h-4 w-4" />
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="relative overflow-hidden rounded-md border border-brand-border bg-white transition hover:border-brand-border hover:shadow-soft">
      <Link href={`/product/${product.id}`} className="block cursor-pointer">
        <PlaceholderMedia label={product.title} ratio="square" tone="clay" src={product.images[0]} />
        <div className="space-y-1 p-2">
          <h3 className="line-clamp-2 min-h-10 text-sm font-semibold">{product.title}</h3>
          <p className="text-sm font-bold text-primary">{"\u20B9"}{product.price.toLocaleString("en-IN")}</p>
          <p className="truncate text-xs text-textSecondary">{artisan.name}</p>
          <div className="flex items-center gap-1 text-xs text-textSecondary">
            <Star className="h-3.5 w-3.5 fill-warning text-warning" />
            {product.rating.toFixed(1)}
          </div>
        </div>
      </Link>
      {onQuickAdd ? (
        <button
          type="button"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            onQuickAdd();
          }}
          className="absolute right-2 top-2 rounded-full bg-white/90 p-2 text-primary shadow-sm transition hover:bg-primary hover:text-white"
          aria-label={t("Add {title} to cart", { title: product.title })}
        >
          <ShoppingBag className="h-4 w-4" />
        </button>
      ) : null}
    </article>
  );
}

