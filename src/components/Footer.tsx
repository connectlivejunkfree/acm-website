import Link from "next/link";
import { navigation, site } from "@/lib/content";
import { Fact } from "./Fact";
import { Logo } from "./Logo";
import { BbbBadge } from "./BrandBand";

export function Footer() {
  const s = site.showroom;
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo tone="light" />
          <p>
            <Fact k="since" field="long" />.
          </p>
          <div className="footer__badges">
            <BbbBadge size={64} />
            <p className="small">
              <Fact k="bbb" />. <Fact k="chamberAward" />.
            </p>
          </div>
        </div>
        <div>
          <h2 className="footer__heading">Showroom</h2>
          <address>
            {s.street}
            <br />
            {s.city}, {s.region} {s.postal}
          </address>
          <p>
            <Fact k="showroomByAppointment" />
          </p>
          <p>{site.hours.text}</p>
        </div>
        <div>
          <h2 className="footer__heading">Contact</h2>
          <p>
            <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a>
            <br />
            <a href={`mailto:${site.email.text}`}>{site.email.text}</a>
          </p>
          <p>Serving {site.towns.join(", ")} and surrounding areas.</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="footer__heading">Explore</h2>
          <ul>
            {navigation.footer.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container footer__base">
        <p>
          &copy; {site.name.text}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
