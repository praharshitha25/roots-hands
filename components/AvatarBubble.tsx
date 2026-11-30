"use client";

import { useT } from "@/context/LanguageContext";

interface AvatarBubbleProps {
  initials: string;
  size?: "sm" | "md" | "lg";
  ring?: boolean;
}

const sizeClass: Record<NonNullable<AvatarBubbleProps["size"]>, string> = {
  sm: "h-10 w-10 text-xs",
  md: "h-14 w-14 text-sm",
  lg: "h-16 w-16 text-base",
};

// Image values: remote URLs, local /public paths, and artisan uploads (blob:/data:).
const isImageValue = (value: string) => /^(https?:|\/|blob:|data:)/.test(value);

function getInitials(value: string) {
  if (isImageValue(value)) return "";
  return value
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || value.slice(0, 2).toUpperCase();
}

export default function AvatarBubble({ initials, size = "sm", ring = false }: AvatarBubbleProps) {
  const { t } = useT();
  const isImage = isImageValue(initials);
  const avatar = (
    <div className={`${sizeClass[size]} flex items-center justify-center overflow-hidden rounded-full bg-primaryLight font-semibold text-primary`}>
      {isImage ? <img src={initials} alt={t("Artisan profile")} className="h-full w-full object-cover" loading="lazy" /> : getInitials(initials)}
    </div>
  );

  if (!ring) {
    return avatar;
  }

  return <div className="rounded-full bg-gradient-to-br from-primary to-honeyBrown p-0.5">{avatar}</div>;
}
