import { PHONE, PHONE_HREF, hasRealPhone } from "@/lib/site";

export function PhoneText({
  className,
}: {
  className?: string;
}) {
  if (!hasRealPhone || !PHONE_HREF) {
    return null;
  }
  return (
    <a className={className} href={PHONE_HREF}>
      {PHONE}
    </a>
  );
}
