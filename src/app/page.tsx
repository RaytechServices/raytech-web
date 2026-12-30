import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactBlock } from "@/components/ContactBlock";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  ADDITIONAL_OFFERS,
  BACKUP_OFFER,
  CHURCH_LINE,
  CLOSING_BODY,
  CLOSING_FIELD_NOTES,
  CLOSING_TITLE,
  EXPLAIN_BODY,
  EXPLAIN_TITLE,
  FEATURED_OFFER,
  GUIDE_AUTHORITY,
  GUIDE_CLOSE,
  GUIDE_EMPATHY,
  GUIDE_TITLE,
  PLAN_PROMISES,
  PLAN_TITLE,
  PROJECTS_OFFER,
  SERVICES_HUB_LINK,
  STAKES_BODY,
  STAKES_LINKS,
  STAKES_LINKS_INTRO,
  STAKES_TITLE,
  START_STEPS,
  WHO_LINE,
} from "@/lib/home-content";
import { pageMetadata } from "@/lib/metadata";
import {
  CTA_HREF,
  CTA_LABEL,
  EMAIL,
  FIELD_NOTES_URL,
  LEGAL_NAME,
  PHONE_HREF,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Raytech Services | Shelbyville, KY",
  description:
    "Raytech Services is a local team that looks after your technology every month and helps your people use AI, so you have more time for your customers.",
  path: "/",
});

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: LEGAL_NAME,
  url: SITE_URL,
  email: EMAIL,
  areaServed: [
    "Shelbyville",
    "Shelby County",
    "Louisville–Lexington corridor",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "401 4th St #1544",
    addressLocality: "Shelbyville",
    addressRegion: "KY",
    postalCode: "40065",
    addressCountry: "US",
  },
  ...(PHONE_HREF ? { telephone: PHONE_HREF.replace("tel:", "") } : {}),
};

export default function HomePage() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />

        <section className="hero" id="top" aria-label="Welcome">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Raytech Services · Shelbyville, KY</p>
              <h1>Technology problems pull you away from running your business.</h1>
              <p className="hero-subhead">
                Raytech Services is a local team that looks after your technology
                every month and helps your people use AI, so you have more time
                for your customers.
              </p>
              <div className="hero-actions">
                <Link className="btn btn-primary" href={CTA_HREF}>
                  {CTA_LABEL}
                </Link>
              </div>
            </div>
            <figure className="hero-photo">
              <Image
                src="/images/team.jpg"
                alt="The Raytech Services team standing outdoors"
                width={1600}
                height={1068}
                priority
                sizes="(max-width: 959px) 100vw, 50vw"
              />
              <figcaption className="photo-caption">
                The Raytech Services team
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="section" id="who">
          <div className="wrap">
            <h2>{STAKES_TITLE}</h2>
            <p className="lede">{STAKES_BODY}</p>
            <p className="measure">{STAKES_LINKS_INTRO}</p>
            <ul className="stakes-links">
              {STAKES_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
            <p className="measure">{WHO_LINE}</p>
          </div>
        </section>

        <section className="section" id="offers">
          <div className="wrap">
            <article className="featured-panel">
              <p className="offer-number">{FEATURED_OFFER.number}</p>
              <p className="eyebrow">{FEATURED_OFFER.eyebrow}</p>
              <h3>{FEATURED_OFFER.title}</h3>
              <p>{FEATURED_OFFER.body}</p>
              <p className="offer-more">
                <Link href={FEATURED_OFFER.href}>{FEATURED_OFFER.linkLabel}</Link>
              </p>
              <div className="hero-actions" style={{ marginTop: 24 }}>
                <Link className="btn btn-primary" href={CTA_HREF}>
                  {CTA_LABEL}
                </Link>
              </div>
            </article>
          </div>
        </section>

        <section className="section">
          <div className="wrap offer-rule-list">
            {ADDITIONAL_OFFERS.map((offer) => (
              <article className="offer-plain" key={offer.number}>
                <p className="offer-number">{offer.number}</p>
                <h3>{offer.title}</h3>
                <p>{offer.body}</p>
                <p className="offer-more">
                  <Link href={offer.href}>{offer.linkLabel}</Link>
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="section paper-deep">
          <div className="wrap backup-copy">
            <p className="offer-number">{BACKUP_OFFER.number}</p>
            <h2>{BACKUP_OFFER.title}</h2>
            <p>{BACKUP_OFFER.body}</p>
            <p className="offer-more">
              <Link href={BACKUP_OFFER.href}>{BACKUP_OFFER.linkLabel}</Link>
            </p>
          </div>
        </section>

        <section className="section projects-band deep-band">
          <div className="wrap">
            <p className="offer-number">{PROJECTS_OFFER.number}</p>
            <h2>{PROJECTS_OFFER.title}</h2>
            <p className="lede">{PROJECTS_OFFER.body}</p>
            <p className="offer-more">
              <Link href={PROJECTS_OFFER.href}>{PROJECTS_OFFER.linkLabel}</Link>
            </p>
            <p className="offer-more">
              <Link href={SERVICES_HUB_LINK.href}>{SERVICES_HUB_LINK.label}</Link>
            </p>
            <p>{CHURCH_LINE}</p>
          </div>
        </section>

        <section className="section" id="about">
          <span id="story" />
          <div className="wrap story-grid">
            <figure className="photo-figure">
              <Image
                src="/images/adam-rooftop.jpg"
                alt="Adam Raymer-Brown, owner of Raytech Services"
                width={622}
                height={709}
                sizes="(max-width: 959px) 100vw, 40vw"
              />
              <figcaption className="photo-caption">
                Adam Raymer-Brown, owner of Raytech Services
              </figcaption>
            </figure>
            <div>
              <h2>{GUIDE_TITLE}</h2>
              <p className="lede">{GUIDE_EMPATHY}</p>
              <p className="measure">{GUIDE_AUTHORITY}</p>
              <p className="measure">{GUIDE_CLOSE}</p>
            </div>
          </div>
        </section>

        <section className="section" id="how">
          <div className="wrap">
            <h2>{PLAN_TITLE}</h2>
            <ol className="steps-list">
              {START_STEPS.map((step, index) => (
                <li key={step.title}>
                  <span className="offer-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="measure" style={{ marginTop: 24 }}>
              {PLAN_PROMISES}
            </p>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <h2>{EXPLAIN_TITLE}</h2>
            <p className="lede">{EXPLAIN_BODY}</p>
          </div>
        </section>

        <section className="section cta-band deep-band" id="talk">
          <div className="wrap">
            <h2>{CLOSING_TITLE}</h2>
            <p className="lede">{CLOSING_BODY}</p>
            <div className="hero-actions" style={{ margin: "24px 0" }}>
              <Link className="btn btn-on-dark" href={CTA_HREF}>
                {CTA_LABEL}
              </Link>
            </div>
            <ContactBlock tone="deep" />
            <p style={{ marginTop: 24 }}>
              {CLOSING_FIELD_NOTES}{" "}
              <a href={FIELD_NOTES_URL}>Read Raytech Field Notes</a>. Or take a
              short check:{" "}
              <Link href="/quiz">Where does work get stuck?</Link>
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
