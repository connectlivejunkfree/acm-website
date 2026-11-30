import Link from "next/link";

/** Working wordmark until the client supplies original logo files. */
export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link href="/" className={`logo logo--${tone}`}>
      <span className="logo__mark" aria-hidden="true">
        ACM
      </span>
      <span className="logo__words">
        <span className="logo__name">Doors &amp; Windows</span>
        <span className="logo__place">Oshawa &middot; Durham Region</span>
      </span>
    </Link>
  );
}
