import type { Metadata } from "next";
import Link from "next/link";
import { BuyerQuestions } from "@/components/BuyerQuestions";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { pageMetadata } from "@/lib/metadata";
import { BACKUP_AND_CAMERAS } from "@/lib/services-content";
import { CTA_HREF, CTA_LABEL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Protecting your files, building and uptime | Raytech Services",
  description:
    "Raytech Services sets up tested backups, cameras, backup internet, and battery backup, and checks that they work.",
  path: "/services/backup-and-cameras",
});

export default function BackupAndCamerasPage() {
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
            <h1 className="page-title">{BACKUP_AND_CAMERAS.title}</h1>
            <p className="lede">{BACKUP_AND_CAMERAS.problem}</p>
          </div>
        </section>

        <section className="section paper-deep">
          <div className="wrap service-copy">
            <h2>What Raytech does</h2>
            <ul>
              {BACKUP_AND_CAMERAS.items.map((item) => (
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
              {BACKUP_AND_CAMERAS.steps.map((step, index) => (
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
            <p>{BACKUP_AND_CAMERAS.result}</p>
            <div className="hero-actions" style={{ marginTop: 24 }}>
              <Link className="btn btn-primary" href={CTA_HREF}>
                {CTA_LABEL}
              </Link>
            </div>
          </div>
        </section>

        <BuyerQuestions items={BACKUP_AND_CAMERAS.questions} />
      </main>
      <SiteFooter />
    </>
  );
}
