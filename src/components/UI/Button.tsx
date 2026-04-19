import Link from "next/link";

export default function Button({
  children,
  href,
  styleType = "btn-primary",
  className = "",
  target,
  rel,
}: {
  children: React.ReactNode;
  href: string;
  styleType?: string;
  className?: string;
  target?: string;
  rel?: string;
}) {
  return (
    <Link
      href={href}
      target={target}
      rel={rel}
      className={`${styleType} inline-flex items-center justify-center px-8 py-3.5 font-bold transition-all ${className}`}
    >
      {children}
    </Link>
  );
}
