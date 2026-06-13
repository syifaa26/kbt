import Link from "next/link";

export default function AppLogo({
  className = "",
  imageClassName = "h-10 w-auto",
  textClassName = "text-[#111827]",
  accentClassName = "text-[#0b55d9]",
}: {
  className?: string;
  imageClassName?: string;
  textClassName?: string;
  accentClassName?: string;
}) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2 ${className}`} aria-label="KosFinder Home">
      <img src="/logo-icon-transparent.png" alt="" aria-hidden="true" className={imageClassName} />
      <span className={`font-display text-xl font-bold tracking-[0px] ${textClassName}`}>
        KOS<span className={accentClassName}>finder</span>
      </span>
    </Link>
  );
}
