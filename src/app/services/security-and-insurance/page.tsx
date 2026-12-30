import type { Metadata } from "next";
import Link from "next/link";
import { BuyerQuestions } from "@/components/BuyerQuestions";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { pageMetadata } from "@/lib/metadata";
import { SECURITY_AND_INSURANCE } from "@/lib/services-content";
import { CTA_HREF, CTA_LABEL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Knowing where you stand on security | Raytech Services",
  description:
    "Raytech Services helps with safer email and passwords, and explains your setup in plain English.",
  path: "/services/security-and-insurance",
});

export default function SecurityAndInsurancePage() {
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
            <h1 className="page-title">{SECURITY_AND_INSURANCE.title}</h1>
            <p className="lede">{SECURITY_AND_INSURANCE.problem}</p>
          </div>
        </section>

        <section className="section paper-deep">
          <div className="wrap service-copy">
            <h2>What Raytech does</h2>
            <ul>
              {SECURITY_AND_INSURANCE.items.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}:</strong> {item.body}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <h2>How it works</h2>
            <ol className="steps-list">
              {SECURITY_AND_INSURANCE.steps.map((step, index) => (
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
            <p>{SECURITY_AND_INSURANCE.result}</p>
            <div className="hero-actions" style={{ marginTop: 24 }}>
              <Link className="btn btn-primary" href={CTA_HREF}>
                {CTA_LABEL}
              </Link>
            </div>
          </div>
        </section>

        <BuyerQuestions items={SECURITY_AND_INSURANCE.questions} />
      </main>
      <SiteFooter />
    </>
  );
}
