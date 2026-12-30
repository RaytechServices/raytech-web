import {
  SMS_PROGRAM_NUMBER,
  SMS_PROGRAM_SMS_HREF,
  SMS_PROGRAM_TEL_HREF,
} from "@/lib/site";

export function SmsProgramNumber({
  href = "tel",
}: {
  href?: "tel" | "sms";
}) {
  return (
    <a href={href === "sms" ? SMS_PROGRAM_SMS_HREF : SMS_PROGRAM_TEL_HREF}>
      {SMS_PROGRAM_NUMBER}
    </a>
  );
}
