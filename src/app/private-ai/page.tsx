import type { Metadata } from "next";
import Link from "next/link";
import { BuyerQuestions } from "@/components/BuyerQuestions";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { pageMetadata } from "@/lib/metadata";
import { PRIVATE_AI } from "@/lib/services-content";
import { CTA_HREF, CTA_LABEL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Using AI while your information stays yours | Raytech Services",
  description:
    "Raytech Services sets up Private AI and helps your team use AI for everyday work, with your people checking the results.",
  path: "/private-ai",
});

export default function PrivateAiPage() {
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
            <h1 className="page-title">{PRIVATE_AI.title}</h1>
            <p className="lede">{PRIVATE_AI.problem}</p>
          </div>
        </section>

        <section className="section paper-deep">
          <div className="wrap service-copy">
            <h2>What Raytech does</h2>
            <ul>
              <li>
                <strong>Private AI:</strong> {PRIVATE_AI.privateAi}
              </li>
              <li id="everyday">
                <strong>AI help for everyday work:</strong> {PRIVATE_AI.everyday}
              </li>
            </ul>
            <p>{PRIVATE_AI.limits}</p>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <h2>How it works</h2>
            <ol className="steps-list">
              {PRIVATE_AI.steps.map((step, index) => (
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
            <p>{PRIVATE_AI.result}</p>
            <div className="hero-actions" style={{ marginTop: 24 }}>
              <Link className="btn btn-primary" href={CTA_HREF}>
                {CTA_LABEL}
              </Link>
            </div>
          </div>
        </section>

        <BuyerQuestions items={PRIVATE_AI.questions} />
      </main>
      <SiteFooter />
    </>
  );
}
