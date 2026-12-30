/** Service hub copy from the Dec 30 What We Do draft. Confirm and webinar items omitted. */

export const SERVICES_HUB_TITLE = "What we can do to help";
export const SERVICES_HUB_INTRO =
  "Most people who call us start with a problem, not a product name. Find the one that sounds like yours, and we'll show you how we help. If you're not sure, tell us what's slowing your team down and we'll sort it out with you.";
export const SERVICES_HUB_CLOSE = "Not sure which one fits?";

export const SERVICES_HUB_GROUPS = [
  {
    title: "Things keep breaking, and it all lands on me",
    problem:
      "Nobody's job is looking after the computers, the network and the backups, so small problems wait until they stop someone's work.",
    help: "We look after your technology every month. Health checks, tested backups, and follow-up on anything left open.",
    href: "/services/monthly-plan",
    linkLabel: "See the monthly plan",
  },
  {
    title: "We need something built or fixed for good",
    problem:
      "The Wi-Fi doesn't reach, the network closet is a tangle, or you're moving or adding space.",
    help: "We plan the job with you, do the work, and write down the next steps. Networks, Wi-Fi, cabling, closet cleanup, and more.",
    href: "/services/projects",
    linkLabel: "See projects",
  },
  {
    title: "I'm not sure our files, cameras or internet would hold up",
    problem:
      "A backup nobody has checked, cameras that may not be recording, or an internet outage that stops the day.",
    help: "We set these up and check that they work. Backups that are tested, cameras that record, and backup internet and battery backup.",
    href: "/services/backup-and-cameras",
    linkLabel: "See backup and cameras",
  },
  {
    title: "We want to use AI, but not by handing over our information",
    problem:
      "Your team hears a lot about AI. Some people avoid it, and some paste business details into tools nobody chose.",
    help: "We set up Private AI and help your team use AI for everyday work, with your people checking the results.",
    href: "/private-ai",
    linkLabel: "See Private AI",
  },
  {
    title: "I need to know where we stand on security",
    problem: 'You want a clear answer to "are we protected?"',
    help: "We review your setup and explain it in plain English.",
    href: "/services/security-and-insurance",
    linkLabel: "See security and insurance",
  },
] as const;

export const MONTHLY_PLAN = {
  title: "Someone to look after your technology",
  problem:
    "Your people lose time when the Wi-Fi drops or a file won't open. A backup can stop without anyone noticing. And sooner or later, it all lands back on you. You didn't start your business to be the office IT person.",
  does: "On the monthly plan, we look after your technology. We run health checks, test your backups, and give you priority when something breaks. When something is left open, we give it an owner and follow up.",
  steps: [
    "Tell us what's slowing you down.",
    "We look at how you work and what's there.",
    "We look after it every month.",
  ],
  result:
    "You know who is looking after your technology. When you call, you talk to local people who already know your setup. You spend your week running the business.",
  fieldNotes: "Not ready to talk?",
} as const;
