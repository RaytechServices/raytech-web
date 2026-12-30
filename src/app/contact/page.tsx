import type { Metadata } from "next";
import { ContactBlock } from "@/components/ContactBlock";
import { ContactForm } from "@/components/ContactForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact | Raytech Services",
  description:
    "Contact Raytech Services in Shelbyville, KY. Send a short note and the team will follow up.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="section">
          <div className="wrap contact-page">
            <h1 className="page-title">Contact</h1>
            <p className="lede">
              Tell us what&apos;s slowing your team down. We&apos;ll talk it
              through in plain English.
            </p>
            <div className="contact-layout">
              <ContactForm />
              <ContactBlock />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
