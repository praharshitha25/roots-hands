"use client";
import AvatarBubble from "@/components/AvatarBubble";
import type { Artisan } from "@/lib/mockData";
interface ArtisanCardProps { artisan: Artisan; onFollow?: () => void; compact?: boolean; }
export default function ArtisanCard({ artisan, onFollow, compact = false }: ArtisanCardProps) { return <article className={`${compact ? "w-16" : "w-36 rounded-md border border-brand-border bg-white p-3"} shrink-0 text-center`}><div className="flex justify-center"><AvatarBubble initials={artisan.avatar} size={compact ? "lg" : "lg"} ring/></div><h3 className="mt-2 truncate text-sm font-bold">{compact ? artisan.name.split(" ")[0] : artisan.name}</h3>{compact ? null : <><p className="truncate text-xs text-textSecondary">{artisan.craftType}</p><button type="button" onClick={onFollow} className="mt-3 w-full cursor-pointer rounded-md bg-primaryLight py-2 text-xs font-semibold text-primary hover:bg-sandBrown">Follow</button></>}</article>; }


