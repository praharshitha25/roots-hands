interface PlaceholderMediaProps {
  label: string;
  ratio?: "square" | "video" | "wide";
  tone?: "amber" | "purple" | "green" | "rose";
}

const ratioClass: Record<NonNullable<PlaceholderMediaProps["ratio"]>, string> = {
  square: "aspect-square",
  video: "aspect-video",
  wide: "aspect-[4/3]",
};

const toneClass: Record<NonNullable<PlaceholderMediaProps["tone"]>, string> = {
  amber: "from-amber-100 via-orange-100 to-yellow-200 text-amber-900",
  purple: "from-violet-100 via-fuchsia-100 to-purple-200 text-primary",
  green: "from-emerald-100 via-lime-100 to-teal-200 text-emerald-900",
  rose: "from-rose-100 via-orange-100 to-pink-200 text-rose-900",
};

export default function PlaceholderMedia({ label, ratio = "square", tone = "amber" }: PlaceholderMediaProps) {
  return (
    <div className={`${ratioClass[ratio]} flex w-full items-center justify-center bg-gradient-to-br ${toneClass[tone]}`}>
      <span className="px-4 text-center text-sm font-semibold">{label}</span>
    </div>
  );
}

