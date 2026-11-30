import { BRAND } from "@/lib/brand";

interface CraftLogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

const sizeMap: Record<NonNullable<CraftLogoProps["size"]>, string> = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-14 w-14",
};

export default function CraftLogo({ size = "md", showText = true }: CraftLogoProps) {
  return (
    <div className="flex items-center gap-2">
      <svg className={sizeMap[size]} viewBox="0 0 64 64" fill="none" aria-label={BRAND.name}>
        <rect width="64" height="64" rx="18" fill="var(--honey-brown)" />
        <path
          d="M20 37c0-9.4 5.8-17 13-17 5.6 0 10.4 4.7 12.2 11.3C39.7 29 33.7 31.1 30 36.7c-2.5 3.8-6.2 5.2-10 4.4V37Z"
          fill="var(--cream-brown)"
        />
        <path
          d="M18 43c6 3.4 13.5 2 17.7-4.4 3.6-5.5 9.4-6.5 14.3-3.6-1.2 8.4-7.1 14.9-14.3 14.9H24.5A6.5 6.5 0 0 1 18 43Z"
          fill="var(--caramel)"
        />
        <circle cx="31" cy="27" r="3" fill="var(--white)" />
      </svg>
      {showText ? <span className="text-xl font-bold text-textPrimary">{BRAND.name}</span> : null}
    </div>
  );
}
