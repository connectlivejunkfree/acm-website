import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/content";

/** ACM's own logo, taken unchanged from the current website. Dark version on light backgrounds, white on dark. */
export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const light = tone === "light";
  return (
    <Link href="/" className={`logo logo--${tone}`}>
      <Image
        src={light ? "/images/acm/brand/acm-pro-logo-white.png" : "/images/acm/brand/acm-pro-logo-black.png"}
        alt={site.name.text}
        width={light ? 107 : 81}
        height={light ? 150 : 113}
        className="logo__img"
        priority={!light}
        unoptimized
      />
      <span className="logo__place" aria-hidden="true">
        Oshawa
        <br />
        Durham Region
      </span>
    </Link>
  );
}
