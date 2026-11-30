import type React from "react";
import Image from "next/image";
import { Fact } from "./Fact";

const partners = [
  { name: "North Star Windows & Doors", src: "/images/acm/brand/north-star.png", w: 269, h: 103, show: 46 },
  { name: "Dorplex Entry Systems", src: "/images/acm/brand/doorplex.png", w: 171, h: 64, show: 34 },
  { name: "Everlast Group of Companies", src: "/images/acm/brand/everlast.png", w: 280, h: 50, show: 30 },
  { name: "Kaycan", src: "/images/acm/brand/kaycan.png", w: 256, h: 36, show: 20 },
];

/** The supplier logos and BBB A+ badge ACM already shows on its current site. */
export function BrandBand() {
  return (
    <section className="brands" aria-label="Products we install and accreditation">
      <div className="container brands__inner">
        <div className="brands__bbb">
          <BbbBadge />
          <p>
            <Fact k="bbb" />
          </p>
        </div>
        <div className="brands__partners">
          <p className="brands__label">Products we install</p>
          <ul>
            {partners.map((p) => (
              <li key={p.name} style={{ "--logo-h": `${p.show}px` } as React.CSSProperties}>
                <Image src={p.src} alt={p.name} width={p.w} height={p.h} unoptimized />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function BbbBadge({ size = 92 }: { size?: number }) {
  return (
    <Image
      src="/images/acm/brand/bbb-a-plus.png"
      alt="BBB Accredited Business, A+ rating"
      width={Math.round((size * 133) / 92)}
      height={size}
      className="bbb-badge"
      unoptimized
    />
  );
}
