import Image from "next/image";
import Link from "next/link";
import {
  ADDRESS,
  EMAIL,
  EMAIL_HREF,
  PHONE,
  PHONE_HREF,
} from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Image
            src="/images/logo.png"
            alt="RayTech Services"
            width={140}
            height={36}
          />
          <p>RayTech Services, LLC</p>
          <p>{ADDRESS}</p>
          <p>
            Call or text{" "}
            <a href={PHONE_HREF}>{PHONE}</a>
            {" · "}
            <a href={EMAIL_HREF}>{EMAIL}</a>
          </p>
        </div>
        <div className="footer-links">
          <Link href="/#story">Story</Link>
          <Link href="/#offers">What we do</Link>
          <Link href="/#talk">Let’s talk</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/sms-terms">SMS Terms</Link>
        </div>
      </div>
    </footer>
  );
}
