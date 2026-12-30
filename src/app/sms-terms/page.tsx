import type { Metadata } from "next";
import Link from "next/link";
import { SmsProgramNumber } from "@/components/SmsProgramNumber";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { pageMetadata } from "@/lib/metadata";
import {
  LEGAL_NAME,
  SMS_PROGRAM_NAME,
  SMS_PROGRAM_NUMBER,
  SUPPORT_EMAIL,
  SUPPORT_EMAIL_HREF,
} from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "SMS Terms | Raytech Services",
  description:
    "Terms for Raytech Services support texts: two-way customer care conversations, opt-in, STOP, HELP, and message rates.",
  path: "/sms-terms",
});

export default function SmsTermsPage() {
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
            <h1>SMS Terms</h1>
            <p className="legal-meta">{SMS_PROGRAM_NAME}</p>

            <h2>Program name</h2>
            <p>{SMS_PROGRAM_NAME}.</p>

            <h2>Program description</h2>
            <p>
              {LEGAL_NAME} uses text messaging for two-way customer care and
              support conversations with clients and people who contact us. This
              includes replies to your questions, appointment scheduling and
              confirmations, and service or support ticket updates. We do not
              send marketing or promotional text messages through this program.
            </p>

            <h2>How to join</h2>
            <p>
              You opt in by texting us first at <SmsProgramNumber href="sms" />,
              or by agreeing verbally to receive customer care texts from us.
            </p>

            <h2>Message frequency</h2>
            <p>
              Message frequency varies based on your conversation and service
              needs.
            </p>

            <h2>Costs</h2>
            <p>Msg &amp; data rates may apply.</p>

            <h2>Opt out</h2>
            <p>
              Reply STOP to {SMS_PROGRAM_NUMBER} to opt out at any time. You
              will receive one confirmation message and no further texts. Reply
              START to {SMS_PROGRAM_NUMBER} to resubscribe.
            </p>

            <h2>Help</h2>
            <p>
              Reply HELP to {SMS_PROGRAM_NUMBER} for help, call{" "}
              <SmsProgramNumber />, or email{" "}
              <a href={SUPPORT_EMAIL_HREF}>{SUPPORT_EMAIL}</a>.
            </p>

            <h2>Privacy</h2>
            <p>
              See our <Link href="/privacy-policy">Privacy Policy</Link>. Mobile
              phone numbers and SMS opt-in data and consent are never shared or
              sold to third parties for marketing purposes.
            </p>

            <h2>Carriers</h2>
            <p>
              Carriers are not liable for delayed or undelivered messages.
            </p>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
