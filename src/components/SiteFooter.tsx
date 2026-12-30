import Link from "next/link";
import { ContactBlock } from "@/components/ContactBlock";
import { FIELD_NOTES_URL, LEGAL_NAME, SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link className="wordmark" href="/">
            {SITE_NAME}
          </Link>
          <p>{LEGAL_NAME}</p>
          <ContactBlock />
        </div>
        <nav className="footer-links" aria-label="Footer">
          <Link href="/services">Services</Link>
          <Link href="/about">About</Link>
          <a href={FIELD_NOTES_URL}>Field Notes</a>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/sms-terms">SMS Terms</Link>
        </nav>
      </div>
    </footer>
  );
}
