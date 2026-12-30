import type { Metadata } from "next";
import Link from "next/link";
import { SmsProgramNumber } from "@/components/SmsProgramNumber";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { pageMetadata } from "@/lib/metadata";
import {
  LEGAL_ADDRESS,
  LEGAL_NAME,
  POLICY_EFFECTIVE_DATE,
  SUPPORT_EMAIL,
  SUPPORT_EMAIL_HREF,
} from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy | Raytech Services",
  description:
    "How Raytech Services, LLC collects, uses, and protects contact information, including mobile numbers and SMS opt-in data.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <article className="section legal">
          <div className="wrap legal-copy">
            <p className="eyebrow">{LEGAL_NAME}</p>
            <h1>Privacy Policy</h1>
            <p className="legal-meta">Effective {POLICY_EFFECTIVE_DATE}.</p>

            <p>
              {LEGAL_NAME} (“Raytech”, “we”, “us”) respects your privacy. This
              policy explains what information we collect through raytech.co, by
              phone, by email, and by text message, and how we use it.
            </p>

            <h2>Information we collect</h2>
            <p>
              Contact details you give us, such as your name, business name,
              email address, phone or mobile number, and the content of messages
              you send us, including text messages and any consent records.
            </p>

            <h2>How we use it</h2>
            <p>
              To respond to your inquiries, provide and support our services,
              schedule appointments, send service and ticket updates, and keep
              business records.
            </p>

            <h2>Text messaging (SMS)</h2>
            <p>
              If you text us or agree to receive text messages from us, we use
              your mobile number and message content only to communicate with
              you about your inquiry or our services. See our{" "}
              <Link href="/sms-terms">SMS Terms</Link> for program details,
              including how to opt out.
            </p>

            <h2>No sharing of mobile information</h2>
            <p>
              We never sell, rent, or share your mobile phone number, text
              messaging opt-in data, or consent with third parties or affiliates
              for their marketing or promotional purposes. Text messaging
              originator opt-in data and consent will not be shared with any
              third parties, except service providers that help us deliver
              messages (such as our phone and messaging providers), and only as
              needed to provide the messaging service.
            </p>

            <h2>Other sharing</h2>
            <p>
              We do not sell your personal information. We share information
              only with service providers who help us operate our business, or
              when required by law.
            </p>

            <h2>Your choices</h2>
            <p>
              You can opt out of text messages at any time by replying STOP.
              Reply HELP for help.
            </p>

            <h2>Contact</h2>
            <p>
              {LEGAL_NAME}, {LEGAL_ADDRESS}. Phone <SmsProgramNumber />. Email{" "}
              <a href={SUPPORT_EMAIL_HREF}>{SUPPORT_EMAIL}</a>.
            </p>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
