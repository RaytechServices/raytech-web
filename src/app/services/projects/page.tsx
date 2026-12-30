import type { Metadata } from "next";
import Link from "next/link";
import { BuyerQuestions } from "@/components/BuyerQuestions";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { pageMetadata } from "@/lib/metadata";
import { PROJECTS } from "@/lib/services-content";
import { CTA_HREF, CTA_LABEL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Something built or fixed for good | Raytech Services",
  description:
    "Raytech Services plans networks, Wi-Fi, cabling, closet cleanup, and related one-time work, then writes down the next steps.",
  path: "/services/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="section">
          <div className="wrap service-copy">
            <p className="eyebrow">
              <Link href="/services">What we do</Link>
            </p>
            <h1 className="page-title">{PROJECTS.title}</h1>
            <p className="lede">{PROJECTS.problem}</p>
          </div>
        </section>

        <section className="section paper-deep">
          <div className="wrap service-copy">
            <h2>What Raytech does</h2>
            <p>{PROJECTS.does}</p>
            <ul>
              {PROJECTS.items.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}:</strong>{" "}
                  {"href" in item && item.href ? (
                    <Link href={item.href}>{item.body}</Link>
                  ) : (
                    item.body
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <h2>How it works</h2>
            <ol className="steps-list">
              {PROJECTS.steps.map((step, index) => (
                <li key={step}>
                  <span className="offer-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{step}</h3>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section">
          <div className="wrap service-copy">
            <h2>What you get</h2>
            <p>{PROJECTS.result}</p>
            <div className="hero-actions" style={{ marginTop: 24 }}>
              <Link className="btn btn-primary" href={CTA_HREF}>
                {CTA_LABEL}
              </Link>
            </div>
          </div>
        </section>

        <BuyerQuestions items={PROJECTS.questions} />
      </main>
      <SiteFooter />
    </>
  );
}
