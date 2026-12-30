/** Homepage placeholder copy for Phase 1. Show these strings as written. */

export const WHO_TITLE = "{{WHO_TITLE}}";
export const WHO_BODY = "{{WHO_BODY}}";

export const OFFER_1_TITLE = "{{OFFER_1_TITLE}}";
export const OFFER_1_BODY = "{{OFFER_1_BODY}}";
export const OFFER_2_TITLE = "{{OFFER_2_TITLE}}";
export const OFFER_2_BODY = "{{OFFER_2_BODY}}";
export const OFFER_3_TITLE = "{{OFFER_3_TITLE}}";
export const OFFER_3_BODY = "{{OFFER_3_BODY}}";
export const OFFER_4_TITLE = "{{OFFER_4_TITLE}}";
export const OFFER_4_BODY = "{{OFFER_4_BODY}}";
export const OFFER_5_TITLE = "{{OFFER_5_TITLE}}";
export const OFFER_5_BODY = "{{OFFER_5_BODY}}";

export const STEP_1 = "{{STEP_1}}";
export const STEP_2 = "{{STEP_2}}";
export const STEP_3 = "{{STEP_3}}";
export const STEP_4 = "{{STEP_4}}";

export const CLOSING_TITLE = "{{CLOSING_TITLE}}";

export const FEATURED_OFFER = {
  number: "01",
  title: OFFER_1_TITLE,
  body: OFFER_1_BODY,
} as const;

export const ADDITIONAL_OFFERS = [
  { number: "02", title: OFFER_2_TITLE, body: OFFER_2_BODY },
  { number: "03", title: OFFER_3_TITLE, body: OFFER_3_BODY },
] as const;

export const BACKUP_OFFER = {
  number: "04",
  title: OFFER_4_TITLE,
  body: OFFER_4_BODY,
  placeholder: "[Photo placeholder: team member checking a backup or small server]",
} as const;

export const PROJECTS_OFFER = {
  number: "05",
  title: OFFER_5_TITLE,
  body: OFFER_5_BODY,
  placeholder: "[Photo placeholder: hands dressing cables]",
} as const;

export const START_STEPS = [STEP_1, STEP_2, STEP_3, STEP_4] as const;

export const PEOPLE_PLACEHOLDERS = [
  "[Photo placeholder: team member labeling a network rack]",
  "[Photo placeholder: team member mounting a camera]",
] as const;
