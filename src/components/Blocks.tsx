import Link from "next/link";
import { Fact, isShown } from "./Fact";
import { Photo } from "./Photo";
import { PriceRange, formatCad } from "./PriceRange";
import { QuoteForm } from "./QuoteForm";
import { ReviewSlot } from "./ReviewSlot";
import { Rich } from "./Rich";
import { pricing, reviews, site, type FactKey } from "@/lib/content";

/*
 * Every inner page is a list of blocks written in content/pages/<page>.ts.
 * To change a page, edit its content file; to add a new kind of section, add a block type here.
 */

type Card = { name: string; body: string; image?: string; href?: string; tag?: string };

export type Block =
  | { type: "hero"; eyebrow?: string; title: string; intro: string; image?: string; cta?: string }
  | { type: "intro"; title?: string; body: string[] }
  | { type: "cards"; eyebrow?: string; title: string; intro?: string; items: Card[]; columns?: 2 | 3 | 4; tone?: "paper" }
  | { type: "split"; eyebrow?: string; title: string; body: string[]; bullets?: string[]; image?: string; reverse?: boolean; tone?: "paper" | "forest"; link?: { label: string; href: string } }
  | { type: "steps"; title: string; intro?: string; steps: { name: string; body: string }[]; tone?: "paper" }
  | { type: "compare"; title: string; intro?: string; head: string[]; rows: string[][]; note?: string; tone?: "paper" }
  | { type: "facts"; title: string; facts: string[] }
  | { type: "faq"; title?: string; items: { q: string; a: string }[]; tone?: "paper" }
  | { type: "tiers"; title?: string; intro?: string }
  | { type: "priceTable"; title: string; intro?: string; filter?: string[] }
  | { type: "gallery"; title: string; intro?: string; images: string[]; tone?: "paper" }
  | { type: "reviews"; title?: string; all?: boolean }
  | { type: "towns"; title: string; intro?: string; towns: { name: string; body: string }[] }
  | { type: "slot"; title: string; body: string }
  | { type: "contact"; title: string; intro: string }
  | { type: "cta"; title: string; body: string };

const section = (tone?: string) => `section${tone ? ` section--${tone}` : ""}`;

function Head({ eyebrow, title, intro, light }: { eyebrow?: string; title: string; intro?: string; light?: boolean }) {
  return (
    <header className="section__head">
      {eyebrow && <p className={`eyebrow${light ? " eyebrow--light" : ""}`}>{eyebrow}</p>}
      <h2>
        <Rich text={title} />
      </h2>
      {intro && (
        <p>
          <Rich text={intro} />
        </p>
      )}
    </header>
  );
}

function PriceLabel() {
  return pricing.status === "confirmed" ? null : <span className="price-label">{pricing.label}</span>;
}

function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case "hero":
      return (
        <section className="page-hero">
          <div className="container page-hero__inner">
            <div className="page-hero__text">
              {b.eyebrow && <p className="eyebrow">{b.eyebrow}</p>}
              <h1>
                <Rich text={b.title} />
              </h1>
              <p className="page-hero__intro">
                <Rich text={b.intro} />
              </p>
              <div className="hero__actions">
                <Link className="btn btn--primary" href="#estimate">
                  {b.cta ?? "Book a free consultation"}
                </Link>
                <a className="btn btn--outline" href={`tel:${site.phone.tel}`}>
                  Call {site.phone.display}
                </a>
              </div>
            </div>
            {b.image && <Photo k={b.image} className="page-hero__photo" priority sizes="(max-width: 860px) 100vw, 45vw" />}
          </div>
        </section>
      );

    case "intro":
      return (
        <section className="section section--tight">
          <div className="container prose">
            {b.title && <h2>{b.title}</h2>}
            {b.body.map((p) => (
              <p key={p}>
                <Rich text={p} />
              </p>
            ))}
          </div>
        </section>
      );

    case "cards":
      return (
        <section className={section(b.tone)}>
          <div className="container">
            <Head eyebrow={b.eyebrow} title={b.title} intro={b.intro} />
            <ul className={`cards cards--${b.columns ?? 3}`}>
              {b.items.map((c) => (
                <li key={c.name} className="card">
                  {c.image && <Photo k={c.image} className="card__photo" sizes="(max-width: 760px) 100vw, 33vw" />}
                  <div className="card__body">
                    {c.tag && <p className="card__tag">{c.tag}</p>}
                    <h3>{c.name}</h3>
                    <p>
                      <Rich text={c.body} />
                    </p>
                    {c.href && (
                      <Link className="text-link" href={c.href}>
                        Learn more
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      );

    case "split":
      return (
        <section className={section(b.tone)}>
          <div className={`container split${b.reverse ? " split--reverse" : ""}`}>
            <div className="split__text">
              {b.eyebrow && <p className={`eyebrow${b.tone === "forest" ? " eyebrow--light" : ""}`}>{b.eyebrow}</p>}
              <h2>
                <Rich text={b.title} />
              </h2>
              {b.body.map((p) => (
                <p key={p}>
                  <Rich text={p} />
                </p>
              ))}
              {b.bullets && (
                <ul className="ticks">
                  {b.bullets.map((x) => (
                    <li key={x}>
                      <Rich text={x} />
                    </li>
                  ))}
                </ul>
              )}
              {b.link && (
                <Link className={`text-link${b.tone === "forest" ? " text-link--light" : ""}`} href={b.link.href}>
                  {b.link.label}
                </Link>
              )}
            </div>
            {b.image && <Photo k={b.image} className="split__photo" sizes="(max-width: 860px) 100vw, 50vw" />}
          </div>
        </section>
      );

    case "steps":
      return (
        <section className={section(b.tone)}>
          <div className="container">
            <Head title={b.title} intro={b.intro} />
            <ol className="steps">
              {b.steps.map((s, i) => (
                <li key={s.name} className="step">
                  <span className="step__num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3>{s.name}</h3>
                  <p>
                    <Rich text={s.body} />
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      );

    case "compare":
      return (
        <section className={section(b.tone)}>
          <div className="container">
            <Head title={b.title} intro={b.intro} />
            <div className="table-wrap">
              <table className="compare">
                <thead>
                  <tr>
                    {b.head.map((h, i) => (
                      <th key={h || i} scope="col">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {b.rows.map((r) => (
                    <tr key={r[0]}>
                      {r.map((c, i) =>
                        i === 0 ? (
                          <th key={i} scope="row">
                            {c}
                          </th>
                        ) : (
                          <td key={i}>
                            <Rich text={c} />
                          </td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {b.note && (
              <p className="small table-note">
                <Rich text={b.note} />
              </p>
            )}
          </div>
        </section>
      );

    case "facts":
      return (
        <section className="section section--forest">
          <div className="container">
            <Head title={b.title} light />
            <ul className="fact-grid">
              {(b.facts as FactKey[]).filter(isShown).map((k) => (
                <li key={k}>
                  <Fact k={k} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      );

    case "faq":
      return (
        <section className={section(b.tone)}>
          <div className="container faq">
            <Head title={b.title ?? "Questions homeowners ask"} />
            <div className="faq__list">
              {b.items.map((f) => (
                <details key={f.q} className="faq__item">
                  <summary>{f.q}</summary>
                  <p>
                    <Rich text={f.a} />
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      );

    case "tiers":
      return (
        <section className="section section--forest">
          <div className="container">
            <Head
              eyebrow="Investment"
              title={b.title ?? "What a project typically costs"}
              intro={b.intro ?? "Every home is different, so every quote is written for your openings. These ranges help you plan."}
              light
            />
            <ul className="tiers">
              {pricing.tiers.map((t) => (
                <li key={t.key} className="tier">
                  <h3>{t.name}</h3>
                  <p className="tier__example">{t.example}</p>
                  <p className="tier__label">Typical range</p>
                  <PriceRange from={t.from} to={t.to} />
                </li>
              ))}
            </ul>
            <p className="tiers__basis">
              <PriceLabel /> {pricing.basis}
            </p>
          </div>
        </section>
      );

    case "priceTable": {
      const rows = pricing.reference.filter((r) => !b.filter || b.filter.some((f) => r.item.toLowerCase().includes(f)));
      const used = [...new Set(rows.map((r) => r.source))];
      return (
        <section className="section">
          <div className="container">
            <Head title={b.title} intro={b.intro} />
            <div className="table-wrap">
              <table className="compare compare--price">
                <thead>
                  <tr>
                    <th scope="col">Product</th>
                    <th scope="col">Typical installed range</th>
                    <th scope="col">Unit</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.item}>
                      <th scope="row">{r.item}</th>
                      <td className="num">
                        {formatCad(r.from)} – {formatCad(r.to)}
                      </td>
                      <td>{r.unit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="small table-note">
              <PriceLabel /> {pricing.basis} Sources:{" "}
              {used.map((s, i) => {
                const src = pricing.sources[s as keyof typeof pricing.sources];
                return (
                  <span key={s}>
                    {i > 0 && "; "}
                    <a href={src.url} rel="nofollow noopener" target="_blank">
                      {src.name}
                    </a>
                  </span>
                );
              })}
              .
            </p>
          </div>
        </section>
      );
    }

    case "gallery":
      return (
        <section className={section(b.tone)}>
          <div className="container">
            <Head title={b.title} intro={b.intro} />
            <ul className="gallery">
              {b.images.map((k) => (
                <li key={k}>
                  <Photo k={k} className="gallery__photo" sizes="(max-width: 760px) 50vw, 33vw" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      );

    case "reviews": {
      const items = b.all ? reviews.items : reviews.items.slice(0, 3);
      return (
        <section className="section section--paper">
          <div className="container">
            <Head title={b.title ?? "What clients say"} />
            <ul className="quotes">
              {items.map((r) => (
                <li key={r.name} className="quote">
                  <blockquote>
                    <p>&ldquo;{r.quote}&rdquo;</p>
                  </blockquote>
                  <p className="quote__who">
                    <span className="fact-pending" title="Permission to publish name awaiting client">
                      {r.name}
                    </span>
                    {r.place && `, ${r.place}`}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      );
    }

    case "towns":
      return (
        <section className="section">
          <div className="container">
            <Head title={b.title} intro={b.intro} />
            <ul className="cards cards--3">
              {b.towns.map((t) => (
                <li key={t.name} className="card card--plain">
                  <div className="card__body">
                    <h3>{t.name}</h3>
                    <p>
                      <Rich text={t.body} />
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      );

    case "slot":
      return (
        <section className="section section--tight">
          <div className="container">
            <ReviewSlot title={b.title}>{b.body}</ReviewSlot>
          </div>
        </section>
      );

    case "contact":
      return <ContactBlock title={b.title} intro={b.intro} />;

    case "cta":
      return (
        <section className="section section--forest cta-band">
          <div className="container cta-band__inner">
            <div>
              <h2>{b.title}</h2>
              <p>
                <Rich text={b.body} />
              </p>
            </div>
            <div className="hero__actions">
              <Link className="btn btn--brass" href="#estimate">
                Book a free consultation
              </Link>
              <a className="btn btn--ghost-light" href={`tel:${site.phone.tel}`}>
                Call {site.phone.display}
              </a>
            </div>
          </div>
        </section>
      );
  }
}

export function ContactBlock({ title, intro }: { title: string; intro: string }) {
  return (
    <section className="section section--paper" id="estimate">
      <div className="container estimate">
        <div className="estimate__text">
          <p className="eyebrow">Free consultation</p>
          <h2>{title}</h2>
          <p>{intro}</p>
          <div className="estimate__contact">
            <p>Prefer to talk?</p>
            <a className="estimate__phone" href={`tel:${site.phone.tel}`}>
              {site.phone.display}
            </a>
            <p className="small">{site.hours.text}</p>
          </div>
          <p className="small">
            Showroom: {site.showroom.street}, {site.showroom.city} &middot; <Fact k="showroomByAppointment" />
          </p>
        </div>
        <div className="estimate__form">
          <QuoteForm towns={site.towns} />
        </div>
      </div>
    </section>
  );
}

export function Blocks({ blocks, contact = true }: { blocks: Block[]; contact?: boolean }) {
  const hasContact = blocks.some((b) => b.type === "contact");
  return (
    <>
      {blocks.map((b, i) => (
        <BlockView key={i} b={b} />
      ))}
      {contact && !hasContact && (
        <ContactBlock
          title="Start with a conversation"
          intro="Tell us about the project and we will call you back to arrange a visit. This is a request, not a confirmed appointment."
        />
      )}
    </>
  );
}
