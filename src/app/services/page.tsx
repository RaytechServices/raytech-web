import type { Metadata } from "next";
import Link from "next/link";
import { BuyerQuestions } from "@/components/BuyerQuestions";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { pageMetadata } from "@/lib/metadata";
import {
  SERVICES_HUB_CLOSE,
  SERVICES_HUB_GROUPS,
  SERVICES_HUB_INTRO,
  SERVICES_HUB_QUESTIONS,
  SERVICES_HUB_TITLE,
} from "@/lib/services-content";
import { CTA_HREF, CTA_LABEL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "What we can do to help | Raytech Services",
  description:
    "Raytech Services groups its help by the problem you have: monthly care, projects, backup and cameras, Private AI, and security.",
  path: "/services",
});

export default function ServicesHubPage() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="section">
          <div className="wrap">
            <h1 className="page-title">{SERVICES_HUB_TITLE}</h1>
            <p className="lede">{SERVICES_HUB_INTRO}</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href={CTA_HREF}>
                {CTA_LABEL}
              </Link>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap offer-rule-list">
            {SERVICES_HUB_GROUPS.map((group) => (
              <article className="offer-plain" key={group.href}>
                <h2>{group.title}</h2>
                <p>{group.problem}</p>
                <p>{group.help}</p>
                <p className="offer-more">
                  <Link href={group.href}>{group.linkLabel}</Link>
                </p>
              </article>
            ))}
          </div>
        </section>

        <BuyerQuestions items={SERVICES_HUB_QUESTIONS} />

        <section className="section cta-band deep-band">
          <div className="wrap">
            <h2>{SERVICES_HUB_CLOSE}</h2>
            <div className="hero-actions" style={{ margin: "24px 0" }}>
              <Link className="btn btn-on-dark" href={CTA_HREF}>
                {CTA_LABEL}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
