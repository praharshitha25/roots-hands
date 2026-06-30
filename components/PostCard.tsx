"use client";
import { Heart, MessageCircle, Play, Send } from "lucide-react";
import AvatarBubble from "@/components/AvatarBubble";
import PlaceholderMedia from "@/components/PlaceholderMedia";
import type { Artisan, Post } from "@/lib/mockData";
interface PostCardProps { post: Post; artisan: Artisan; liked?: boolean; onLike?: () => void; }
export default function PostCard({ post, artisan, liked = false, onLike }: PostCardProps) { return <article className="border-y border-border"><div className="flex items-center gap-3 p-3"><AvatarBubble initials={artisan.avatar}/><div><p className="text-sm font-bold">{artisan.name}</p><p className="text-xs text-textSecondary">{post.createdAt} ago</p></div></div><div className="relative"><PlaceholderMedia label={artisan.craftType} ratio="video" tone="amber"/>{post.mediaType === "reel" ? <Play className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 fill-white text-white"/> : null}</div><div className="p-3"><div className="flex gap-4"><button type="button" onClick={onLike} className="flex cursor-pointer gap-1 hover:text-primary"><Heart className={`h-5 w-5 ${liked ? "fill-primary text-primary" : ""}`}/>{post.likes + (liked ? 1 : 0)}</button><button type="button" className="flex cursor-pointer gap-1 hover:text-primary"><MessageCircle className="h-5 w-5"/>{post.comments}</button><button type="button" className="cursor-pointer hover:text-primary"><Send className="h-5 w-5"/></button></div><p className="mt-3 text-sm">{post.caption}</p></div></article>; }

