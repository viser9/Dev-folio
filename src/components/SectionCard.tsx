import Link from "next/link";

type SectionCardProps = {
  href: string;
  title: string;
  description: string;
};

export default function SectionCard({
  href,
  title,
  description,
}: SectionCardProps) {
  return (
    <Link
      href={href}
      className="group rounded-md border border-black/10 dark:border-white/10 p-5 hover:border-black/20 dark:hover:border-white/20 transition-colors block bg-white dark:bg-transparent hover:bg-black/[0.02] dark:hover:bg-white/[0.03]"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-base sm:text-lg font-medium tracking-tight">
          {title}
        </h3>
        <span className="text-xs mt-1 text-black/50 dark:text-white/50 group-hover:text-black/70 dark:group-hover:text-white/70 transition-colors">
          →
        </span>
      </div>
      <p className="text-sm text-black/70 dark:text-white/70 mt-2">
        {description}
      </p>
    </Link>
  );
}
