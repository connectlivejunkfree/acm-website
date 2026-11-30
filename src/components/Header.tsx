import Link from "next/link";
import { navigation, site } from "@/lib/content";
import { Logo } from "./Logo";

export function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <Logo />
        <nav className="header__nav" aria-label="Main">
          <ul>
            {navigation.main.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header__actions">
          <a className="header__phone" href={`tel:${site.phone.tel}`}>
            {site.phone.display}
          </a>
          <Link className="btn btn--primary btn--sm" href="/#estimate">
            Free consultation
          </Link>
        </div>
        <details className="header__menu">
          <summary aria-label="Open menu">
            <span className="burger" aria-hidden="true" />
            Menu
          </summary>
          <nav aria-label="Mobile">
            <ul>
              {navigation.main.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </nav>
        </details>
      </div>
    </header>
  );
}
