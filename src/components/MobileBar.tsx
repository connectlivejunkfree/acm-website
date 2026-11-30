import Link from "next/link";
import { site } from "@/lib/content";

/** Always-visible call and estimate buttons on phones. */
export function MobileBar() {
  return (
    <div className="mobile-bar" role="region" aria-label="Quick contact">
      <a className="mobile-bar__call" href={`tel:${site.phone.tel}`}>
        Call {site.phone.display}
      </a>
      <Link className="mobile-bar__quote" href="/#estimate">
        Free consultation
      </Link>
    </div>
  );
}
