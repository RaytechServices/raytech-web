import { PHONE, PHONE_HREF } from "@/lib/site";

export function PhoneText({
  className,
}: {
  className?: string;
}) {
  if (PHONE_HREF) {
    return (
      <a className={className} href={PHONE_HREF}>
        {PHONE}
      </a>
    );
  }
  return <span className={className}>{PHONE}</span>;
}
