/** Service hub copy from the Dec 30 What We Do draft. Confirm and webinar items omitted. */

export const SERVICES_HUB_TITLE = "What we can do to help";
export const SERVICES_HUB_INTRO =
  "Most people who call us start with a problem, not a product name. Find the one that sounds like yours, and we'll show you how we help. If you're not sure, tell us what's slowing your team down and we'll sort it out with you.";
export const SERVICES_HUB_CLOSE = "Not sure which one fits?";

export const SERVICES_HUB_QUESTIONS = [
  {
    question: "How do I know which help fits?",
    answer:
      "Most people who call us start with a problem, not a product name. Find the one that sounds like yours, and we'll show you how we help.",
  },
  {
    question: "Do you work outside Shelbyville?",
    answer:
      "We help businesses, churches and nonprofits around Shelby County and between Louisville and Lexington, on site and remotely.",
  },
  {
    question: "What if I'm not sure?",
    answer:
      "Tell us what's slowing your team down and we'll sort it out with you.",
  },
] as const;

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
  questions: [
    {
      question: "What does the monthly plan include?",
      answer:
        "We look after your technology with health checks, tested backups and follow-up. We'll go over what fits your setup when we talk.",
    },
    {
      question: "Do you work outside Shelbyville?",
      answer:
        "We help businesses, churches and nonprofits around Shelby County and between Louisville and Lexington, on site and remotely.",
    },
    {
      question: "Do I need to know technical terms?",
      answer: "No. Just tell us what's slowing your team down.",
    },
  ],
} as const;

export const PROJECTS = {
  title: "Something built or fixed for good",
  problem:
    "Something needs doing: the Wi-Fi is patchy, the closet is a tangle of cables, you're adding desks or moving, or the phones don't ring the right person. You want the job done right, and you want to know where it starts and where it ends.",
  does: "We agree on the work before we start, do the job, and write down the next steps.",
  items: [
    {
      title: "Networks and Wi-Fi",
      body: "business internet equipment and Wi-Fi that reaches every room, with a guest network and notes on how it was set up.",
    },
    {
      title: "Low-voltage cabling",
      body: "wired network connections where you need them, tested and labeled.",
    },
    {
      title: "Network closet cleanup",
      body: "a neat, labeled closet that's easier to service, with a photo and a simple network map.",
    },
    {
      title: "Cameras",
      body: "see Backup and cameras.",
      href: "/services/backup-and-cameras",
    },
    {
      title: "Email and shared files",
      body: "moving to Microsoft 365 or Google Workspace, with accounts set up in your organization's name.",
    },
    {
      title: "One-time AI setup",
      body: "connecting tools you already use, or organizing files so AI can help with one job.",
    },
  ],
  steps: [
    "Tell us what you're trying to fix or build.",
    "We agree on the scope and write down what finished looks like.",
    "We do the work and hand it over, with written next steps. If you want, the monthly plan can keep it looked after.",
  ],
  result:
    "The work is finished and explained. Everything is labeled, your team can use it, and you have a local team to call if you need more help later.",
  questions: [
    {
      question: "What kinds of projects do you do?",
      answer:
        "Networks, Wi-Fi, low-voltage cabling, network closet cleanup, email and shared files, and one-time AI setup. Cameras are covered with backup and cameras.",
    },
    {
      question: "Do projects come with ongoing care?",
      answer:
        "If you want, the monthly plan can keep the finished work looked after.",
    },
    {
      question: "Do you work outside Shelbyville?",
      answer:
        "We help businesses, churches and nonprofits around Shelby County and between Louisville and Lexington, on site and remotely.",
    },
  ],
} as const;

export const BACKUP_AND_CAMERAS = {
  title: "Protecting your files, building and uptime",
  problem:
    "You aren't sure your files could come back if a computer died or ransomware hit. You don't know if the cameras were recording when something happened. Or the internet goes down and the day stops. That uncertainty sits in the back of your mind.",
  items: [
    {
      title: "File backups",
      body: "automatic backups of your computers and server, with a copy kept off site if you want one, and a test to make sure files can be restored.",
    },
    {
      title: "Backup checks",
      body: "on the monthly plan, we test that backups can be restored, so a problem gets noticed early.",
    },
    {
      title: "Cameras",
      body: "we install cameras and the recorder, set up viewing from your phone, show your staff how to use it, and check that the cameras are recording.",
    },
    {
      title: "Backup internet",
      body: "a second internet connection that switches on by itself when the main one drops.",
    },
    {
      title: "Battery backup",
      body: "battery backup and surge protection so a short power blink doesn't take down your network or lose work.",
    },
  ],
  steps: [
    "Tell us what you need to protect.",
    "We check what you have and tell you what needs attention.",
    "We set it up and keep checking.",
  ],
  result:
    "Your important files are backed up, someone has tested that they can be restored, you can check your cameras when you need to, and a short outage doesn't stop your day.",
  questions: [
    {
      question: "Do you test that backups can be restored?",
      answer:
        "Yes. File backups include a test to make sure files can be restored. On the monthly plan, we test that backups can be restored, so a problem gets noticed early.",
    },
    {
      question: "Can you install cameras?",
      answer:
        "We install cameras and the recorder, set up viewing from your phone, show your staff how to use it, and check that the cameras are recording.",
    },
    {
      question: "What if the internet or power drops?",
      answer:
        "Backup internet is a second internet connection that switches on by itself when the main one drops. Battery backup and surge protection help so a short power blink doesn't take down your network or lose work.",
    },
  ],
} as const;

export const PRIVATE_AI = {
  title: "Using AI while your information stays yours",
  problem:
    "You want your team to use AI with your own documents, but client details and internal notes may be too sensitive for a public AI tool. You feel caught between missing out and taking a risk with information people trusted you with. In some companies, AI use is scattered: personal and work subscriptions mixed together, and no shared rules.",
  privateAi:
    "we set up AI that works with your business information without putting it into a public AI tool, and we show your team how to use it.",
  everyday:
    "show us what your team does over and over. We'll help you find a few jobs where AI can help and show your people how to use it. Your team still checks the work and makes the decisions.",
  limits:
    "We describe Private AI by how it is set up. We don't promise that no information ever leaves your building, and we don't give legal or compliance advice.",
  steps: [
    "Tell us what information you want to protect and which jobs your team has in mind.",
    "We plan a private setup with you.",
    "We set it up and show your team how to use it. We can keep looking after it month to month.",
  ],
  result:
    "Your team uses AI on work that involves your own documents. You know where that information goes, your people decide how it's used, and everyday jobs take less effort.",
  questions: [
    {
      question: "What is Private AI?",
      answer:
        "We set up AI that works with your business information without putting it into a public AI tool, and we show your team how to use it.",
    },
    {
      question: "Do you help with everyday AI work?",
      answer:
        "Show us what your team does over and over. We'll help you find a few jobs where AI can help and show your people how to use it. Your team still checks the work and makes the decisions.",
    },
    {
      question: "Do you promise that no information ever leaves the building?",
      answer:
        "We describe Private AI by how it is set up. We don't promise that no information ever leaves your building, and we don't give legal or compliance advice.",
    },
  ],
} as const;

export const SECURITY_AND_INSURANCE = {
  title: "Knowing where you stand on security",
  problem:
    "A nearby business got hit by an email scam, or your cyber insurance asks what training and protections you have. You want a straight answer about where you're exposed, without scare tactics.",
  items: [
    {
      title: "Safer email and passwords",
      body: "email domain protection, password manager setup, and help spotting scam messages.",
    },
  ],
  steps: [
    "Tell us what prompted the question: an incident, an insurance renewal, or a board asking.",
    "We review your setup and explain what we find.",
    "You decide what to fix. We can do the fixes as a project, or keep things looked after on the monthly plan.",
  ],
  result:
    "You know where you stand, and your staff know what to do when a suspicious message or call arrives.",
  questions: [
    {
      question: "What security help do you list?",
      answer:
        "Safer email and passwords: email domain protection, password manager setup, and help spotting scam messages.",
    },
    {
      question: "Do you work outside Shelbyville?",
      answer:
        "We help businesses, churches and nonprofits around Shelby County and between Louisville and Lexington, on site and remotely.",
    },
    {
      question: "What if I'm not sure where we stand?",
      answer:
        "Tell us what prompted the question: an incident, an insurance renewal, or a board asking. We review your setup and explain what we find.",
    },
  ],
} as const;
