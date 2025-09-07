import Link from "next/link";

type SocialLink = {
  href: string;
  label: string;
};

const links: SocialLink[] = [
  { href: "https://github.com/viser09", label: "GitHub" },
  { href: "https://https://x.com/vks_an", label: "X" },
  { href: "vikasswain1003@example.com", label: "Email" },
  { href: "https://www.linkedin.com/in/vikas-swain-30879922a/", label: "LinkedIn" },
];

export default function SocialLinks() {
  return (
    <div className="flex items-center gap-4 text-sm text-black/70 dark:text-white/70">
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          target="_blank"
          className="hover:underline underline-offset-4"
        >
          {l.label}
        </Link>
      ))}
    </div>
  );
}
