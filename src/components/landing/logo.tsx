import Link from "next/link";

// Reuse the official mark's silhouette and tint it with the site palette.
export function Logo() {
  return (
    <Link href="/" aria-label="SYS-Arena home" className="inline-flex items-center gap-2.5 rounded-lg font-heading text-lg font-bold">
      <span className="brand-mark-icon" aria-hidden="true" />
      <span aria-hidden="true">
        SYS<span className="brand-accent text-gold">-</span>ARENA
      </span>
    </Link>
  );
}
