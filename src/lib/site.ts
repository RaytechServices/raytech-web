/** Public contact facts used on the sales site and A2P compliance pages. */

export const PHONE = "{{PHONE}}"; // swap this single value once Adam confirms routing

const digits = PHONE.replace(/\D/g, "");
export const PHONE_HREF: string | null =
  /^\+?[\d\s().-]+$/.test(PHONE) &&
  (digits.length === 10 || (digits.length === 11 && digits.startsWith("1")))
    ? "tel:+1" + digits.slice(-10)
    : null;

export const hasRealPhone = PHONE_HREF !== null;

export const EMAIL = "adam@raytech.co";
export const ADDRESS = "401 4th St #1544, Shelbyville, KY 40065";
export const CTA_LABEL = "Get help with your tech";
export const CTA_HREF = "/contact";
export const CONTACT_FORM_RECIPIENT = "services+websitecontact@raytech.co";
export const FIELD_NOTES_URL = "https://trbfieldnotes01.apps.grok.bot";

export const LEGAL_NAME = "Raytech Services, LLC";
export const LEGAL_ADDRESS = ADDRESS;
export const EMAIL_HREF =
  "mailto:adam@raytech.co?subject=Get%20help%20with%20your%20tech%20%E2%80%94%20Raytech";
export const SUPPORT_EMAIL = "services@raytech.co";
export const SUPPORT_EMAIL_HREF = "mailto:services@raytech.co";
export const SMS_PROGRAM_NAME = "Raytech Services support texts";
export const SMS_PROGRAM_NUMBER = "502-520-7400";
export const SMS_PROGRAM_TEL_HREF = "tel:+15025207400";
export const SMS_PROGRAM_SMS_HREF = "sms:+15025207400";
export const POLICY_EFFECTIVE_DATE = "December 28, 2026";
export const SITE_URL = "https://www.raytech.co";
export const SITE_NAME = "Raytech Services";
export const CONTACT_FORM_SUBJECT = "Raytech website contact form";
