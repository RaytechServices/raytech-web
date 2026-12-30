import type { Metadata } from "next";
import Link from "next/link";
import { BuyerQuestions } from "@/components/BuyerQuestions";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { pageMetadata } from "@/lib/metadata";
import { MONTHLY_PLAN } from "@/lib/services-content";
import { CTA_HREF, CTA_LABEL, FIELD_NOTES_URL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Someone to look after your technology | Raytech Services",
  description:
    "On the monthly plan, Raytech Services looks after your technology with health checks, tested backups, and follow-up.",
  path: "/services/monthly-plan",
});

export default function MonthlyPlanPage() {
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
            <h1 className="page-title">{MONTHLY_PLAN.title}</h1>
            <p className="lede">{MONTHLY_PLAN.problem}</p>
          </div>
        </section>

        <section className="section paper-deep">
          <div className="wrap service-copy">
            <h2>What Raytech does</h2>
            <p>{MONTHLY_PLAN.does}</p>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <h2>How it starts</h2>
            <ol className="steps-list">
              {MONTHLY_PLAN.steps.map((step, index) => (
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
            <p>{MONTHLY_PLAN.result}</p>
            <div className="hero-actions" style={{ marginTop: 24 }}>
              <Link className="btn btn-primary" href={CTA_HREF}>
                {CTA_LABEL}
              </Link>
            </div>
            <p style={{ marginTop: 24 }}>
              {MONTHLY_PLAN.fieldNotes}{" "}
              <a href={FIELD_NOTES_URL}>Read Raytech Field Notes</a>. Or take a
              short check: <Link href="/quiz">Where does work get stuck?</Link>
            </p>
          </div>
        </section>

        <BuyerQuestions items={MONTHLY_PLAN.questions} />
      </main>
      <SiteFooter />
    </>
  );
}
