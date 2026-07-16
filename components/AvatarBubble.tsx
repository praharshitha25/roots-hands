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

function getInitials(value: string) {
  if (value.startsWith("http")) return "";
  return value
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || value.slice(0, 2).toUpperCase();
}

export default function AvatarBubble({ initials, size = "sm", ring = false }: AvatarBubbleProps) {
  const isImage = initials.startsWith("http");
  const avatar = (
    <div className={`${sizeClass[size]} flex items-center justify-center overflow-hidden rounded-full bg-primaryLight font-semibold text-primary`}>
      {isImage ? <img src={initials} alt="Artisan profile" className="h-full w-full object-cover" loading="lazy" /> : getInitials(initials)}
    </div>
  );

  if (!ring) {
    return avatar;
  }

  return <div className="rounded-full bg-gradient-to-br from-primary to-honeyBrown p-0.5">{avatar}</div>;
}
