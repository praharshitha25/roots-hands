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

export default function AvatarBubble({ initials, size = "sm", ring = false }: AvatarBubbleProps) {
  const avatar = (
    <div className={`${sizeClass[size]} flex items-center justify-center rounded-full bg-primaryLight font-semibold text-primary`}>
      {initials}
    </div>
  );

  if (!ring) {
    return avatar;
  }

  return <div className="rounded-full bg-gradient-to-br from-primary to-pink-500 p-0.5">{avatar}</div>;
}

