import type { Metadata } from "next";
import Link from "next/link";
import { home } from "../../content/pages/home";
import { Fact, isShown } from "@/components/Fact";
import { Photo } from "@/components/Photo";
import { QuoteForm } from "@/components/QuoteForm";
import { PriceRange } from "@/components/PriceRange";
import { ReviewSlot } from "@/components/ReviewSlot";
import { pricing, reviews, site, type FactKey } from "@/lib/content";

export const metadata: Metadata = {
  title: { absolute: `${home.meta.title} | ${site.name.text}` },
  description: home.meta.description,
};

export default function HomePage() {
  const proof = (home.proof as FactKey[]).filter(isShown);
  const why = (home.why.points as FactKey[]).filter(isShown);

  return (
    <>
      <section className="hero">
        <Photo k={home.hero.photo} className="hero__photo" priority sizes="100vw" />
        <div className="container hero__inner">
          <p className="eyebrow eyebrow--light">
            <Fact k={home.hero.eyebrow.fact as FactKey} field="long" />
          </p>
          <h1 className="hero__title">{home.hero.title}</h1>
          <p className="hero__body">{home.hero.body}</p>
          <div className="hero__actions">
            <Link className="btn btn--brass" href="#estimate">
              {home.hero.primary}
            </Link>
            <a className="btn btn--ghost-light" href={`tel:${site.phone.tel}`}>
              Call {site.phone.display}
            </a>
          </div>
        </div>
      </section>

      <section className="proof" aria-label="Credentials">
        <ul className="container proof__list">
          {proof.map((k) => (
            <li key={k}>
              <Fact k={k} />
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="container">
          <header className="section__head">
            <h2>{home.services.title}</h2>
            <p>{home.services.intro}</p>
          </header>
          <ul className="cards">
            {home.services.items.map((s) => (
              <li key={s.name} className="card">
                <Photo k={s.photo} className="card__photo" sizes="(max-width: 760px) 100vw, 25vw" />
                <div className="card__body">
                  <h3>{s.name}</h3>
                  <p>{s.body}</p>
                  <Link className="text-link" href={s.href}>
                    Explore {s.name.toLowerCase()}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--forest">
        <div className="container why">
          <div className="why__text">
            <p className="eyebrow eyebrow--light">{home.why.eyebrow}</p>
            <h2>{home.why.title}</h2>
            <ul className="why__list">
              {why.map((k) => (
                <li key={k}>
                  <h3>
                    <Fact k={k} />
                  </h3>
                  {(k === "noCommission" || k === "studToStud") && (
                    <p>
                      <Fact k={k} field="long" />
                    </p>
                  )}
                </li>
              ))}
            </ul>
            <Link className="text-link text-link--light" href="/how-we-install">
              See how we install
            </Link>
          </div>
          <Photo k={home.why.photo} className="why__photo" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <header className="section__head">
            <p className="eyebrow">{home.lines.eyebrow}</p>
            <h2>{home.lines.title}</h2>
            <p>{home.lines.intro}</p>
          </header>
          <ul className="lines">
            {home.lines.items.map((line) => (
              <li key={line.name} className="line">
                <Photo k={line.photo} className="line__photo" sizes="(max-width: 860px) 100vw, 33vw" />
                <p className="line__brand">
                  <span className="fact-pending" title="Dealer status awaiting client confirmation">
                    {line.brand}
                  </span>
                </p>
                <h3>{line.name}</h3>
                <p>{line.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <header className="section__head">
            <h2>{home.process.title}</h2>
          </header>
          <ol className="steps">
            {home.process.steps.map((step, i) => (
              <li key={step.name} className="step">
                <span className="step__num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{step.name}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--forest" id="investment">
        <div className="container">
          <header className="section__head section__head--row">
            <div>
              <p className="eyebrow eyebrow--light">{home.investment.eyebrow}</p>
              <h2>{home.investment.title}</h2>
              <p className="on-dark-muted">{home.investment.intro}</p>
            </div>
          </header>
          <ul className="tiers">
            {pricing.tiers.map((t) => (
              <li key={t.key} className="tier">
                <h3>{t.name}</h3>
                <p className="tier__example">{t.example}</p>
                <p className="tier__label">{home.investment.rangeLabel}</p>
                <PriceRange from={t.from} to={t.to} />
              </li>
            ))}
          </ul>
          <div className="investment__foot">
            <div>
              <p className="investment__basis">
                {pricing.status !== "confirmed" && <span className="price-label">{pricing.label}</span>}{" "}
                {pricing.basis} Your quote depends on:
              </p>
              <ul className="drivers">
                {pricing.drivers.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
            <div className="investment__side">
              {isShown("financing") ? (
                <p className="investment__financing">
                  <Fact k="financing" field="long" />
                </p>
              ) : (
                <ReviewSlot title="Financing slot">
                  Shown only if ACM offers a financing program. Competitors such as Nordik and Canadian Choice
                  promote financing; we leave it out until ACM confirms one.
                </ReviewSlot>
              )}
              <Link className="btn btn--brass" href="#estimate">
                {home.investment.cta}
              </Link>
              <Link className="text-link text-link--light" href="/pricing">
                {home.investment.guideLink}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <header className="section__head section__head--row">
            <div>
              <h2>{home.projects.title}</h2>
              <p>{home.projects.intro}</p>
            </div>
            <Link className="text-link" href="/projects">
              View all projects
            </Link>
          </header>
          <ul className="gallery">
            {home.projects.items.map((k) => (
              <li key={k}>
                <Photo k={k} className="gallery__photo" sizes="(max-width: 760px) 50vw, 33vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <header className="section__head">
            <h2>{home.reviews.title}</h2>
          </header>
          <ul className="quotes">
            {reviews.items.map((r) => (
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

      <section className="section" id="estimate">
        <div className="container estimate">
          <div className="estimate__text">
            <p className="eyebrow">{home.estimate.eyebrow}</p>
            <h2>{home.estimate.title}</h2>
            <p>{home.estimate.body}</p>
            <ol className="expect">
              {home.estimate.expect.map((e, i) => (
                <li key={e.name}>
                  <span className="expect__num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h3>{e.name}</h3>
                    <p>{e.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="estimate__contact">
              <p>Prefer to talk?</p>
              <a className="estimate__phone" href={`tel:${site.phone.tel}`}>
                {site.phone.display}
              </a>
              <p className="small">{site.hours.text}</p>
            </div>
            <div className="estimate__area">
              <h3>{home.area.title}</h3>
              <p>{home.area.body}</p>
              <p className="small">
                {site.showroom.street}, {site.showroom.city} &middot; <Fact k="showroomByAppointment" />
              </p>
            </div>
          </div>
          <div className="estimate__form">
            <QuoteForm towns={site.towns} />
          </div>
        </div>
      </section>
    </>
  );
}
