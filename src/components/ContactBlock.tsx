import { ADDRESS, EMAIL, EMAIL_HREF } from "@/lib/site";
import { PhoneText } from "@/components/PhoneText";

export function ContactBlock({
  tone = "light",
}: {
  tone?: "light" | "deep";
}) {
  return (
    <address className={`contact-block contact-block-${tone}`}>
      <p>
        <span className="contact-label">Phone</span>
        <PhoneText />
      </p>
      <p>
        <span className="contact-label">Email</span>
        <a href={EMAIL_HREF}>{EMAIL}</a>
      </p>
      <p>
        <span className="contact-label">Mailing address</span>
        {ADDRESS}
      </p>
    </address>
  );
}
