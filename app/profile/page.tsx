"use client";
import { useState } from "react";
import { Mail, Star } from "lucide-react";
import AppShell from "@/components/AppShell";
import AvatarBubble from "@/components/AvatarBubble";
import ProductCard from "@/components/ProductCard";
import { artisans, consumerReviews, products, profileTabs } from "@/lib/mockData";
import { findArtisan } from "@/lib/helpers";
export default function ProfilePage(){const[tab,setTab]=useState("Favorites");return <AppShell><header className="p-5 text-center"><div className="flex justify-center"><div className="scale-125"><AvatarBubble initials="AR" size="lg" ring/></div></div><h1 className="mt-5 text-2xl font-bold">Ananya Rao</h1><p className="mt-1 flex items-center justify-center gap-1 text-sm text-textSecondary"><Mail className="h-4 w-4"/>ananya@example.com</p><div className="mt-5 grid grid-cols-3 border-y border-border py-4"><Stat value="5" label="Orders"/><Stat value="12" label="Favorites"/><Stat value="24" label="Following"/></div><button type="button" className="mt-4 w-full cursor-pointer rounded-md border border-primary py-2.5 font-semibold text-primary hover:bg-primaryLight">Edit Profile</button></header><div className="grid grid-cols-2 border-b border-border">{profileTabs.map(item=><button key={item} onClick={()=>setTab(item)} className={`cursor-pointer border-b-2 py-3 font-semibold hover:text-primary ${tab===item?"border-primary text-primary":"border-transparent text-textSecondary"}`}>{item}</button>)}</div>{tab==="Favorites"?<section className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 lg:gap-5 lg:p-6">{products.slice(0,4).map(product=>{const artisan=findArtisan(artisans,product.artisanId);return artisan?<ProductCard key={product.id} product={product} artisan={artisan}/>:null;})}</section>:<section className="space-y-3 p-4">{consumerReviews.map(review=><article key={review.id} className="rounded-md border border-border p-4"><div className="flex justify-between gap-2"><h2 className="font-bold">{review.productName}</h2><span className="flex shrink-0 items-center gap-1 text-sm"><Star className="h-4 w-4 fill-warning text-warning"/>{review.rating}</span></div><p className="mt-2 text-sm leading-6 text-textSecondary">{review.comment}</p><p className="mt-2 text-xs text-textSecondary">{review.createdAt}</p></article>)}</section>}</AppShell>}
function Stat({value,label}:{value:string;label:string}){return <div><p className="font-bold">{value}</p><p className="text-xs text-textSecondary">{label}</p></div>}



