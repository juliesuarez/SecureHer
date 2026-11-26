// ─────────────────────────────────────────────────────────────────────────────
// All Uganda-specific content lives here: reporting channels, scam patterns,
// fallback keyword rules and the context we give the AI.
//
// ⚠️ TEAM TASK BEFORE DEMO DAY: every item marked `verify: true` must be
// checked by a human (call the number / open the link). Never ship a phone
// number or link you have not checked yourself — a wrong number on a safety
// app can send a victim to a scammer. Unverified items show a small
// "needs checking" tag in development only.
// ─────────────────────────────────────────────────────────────────────────────

import type { IconName } from "@/components/Icon";

export const COUNTRY = "Uganda";

export type Channel = {
  name: string;
  detail: string;
  href?: string;
  phone?: string;
  verify?: boolean;
};

export type ChannelGroup = { title: string; icon: IconName; items: Channel[] };

export const EMERGENCY_NUMBERS = { police: "999", general: "112" }; // TODO: verify

export const CHANNEL_GROUPS: ChannelGroup[] = [
  {
    title: "In danger right now",
    icon: "siren",
    items: [
      {
        name: "Police emergency",
        detail: "If someone threatens to hurt you or knows where you are. Call 999 or 112 from any phone.",
        phone: "999",
        verify: true,
      },
    ],
  },
  {
    title: "Money lost on mobile money",
    icon: "money",
    items: [
      {
        name: "MTN MoMo customer care",
        detail: "Call straight away to try to stop or reverse a transaction. Use only the number printed on your SIM pack or in the MTN app.",
        href: "https://www.mtn.co.ug/",
        verify: true,
      },
      {
        name: "Airtel Money customer care",
        detail: "Call straight away to try to stop or reverse a transaction. Use only the number printed on your SIM pack or in the Airtel app.",
        href: "https://www.airtel.co.ug/",
        verify: true,
      },
    ],
  },
  {
    title: "Report a cybercrime",
    icon: "shield",
    items: [
      {
        name: "Uganda Police Force",
        detail: "Report online fraud, threats, sextortion and harassment at your nearest police station. Ask for the cybercrime desk.",
        href: "https://www.upf.go.ug/",
        verify: true,
      },
      {
        name: "Uganda Communications Commission (UCC)",
        detail: "Complaints about scam SMS, calls and telecom services.",
        href: "https://www.ucc.co.ug/",
        verify: true,
      },
      {
        name: "Personal Data Protection Office (PDPO)",
        detail: "When a company or app (for example a loan app) misuses your personal data or contacts.",
        href: "https://www.pdpo.go.ug/",
        verify: true,
      },
      {
        name: "CERT.UG (NITA-U)",
        detail: "National team for cyber security incidents.",
        href: "https://www.cert.ug/",
        verify: true,
      },
    ],
  },
  {
    title: "Report on apps",
    icon: "smartphone",
    items: [
      { name: "WhatsApp — report and block", detail: "Open the chat → tap the name → Report. Also: account recovery help.", href: "https://faq.whatsapp.com/" },
      { name: "Facebook / Meta — report", detail: "Report abuse, fake accounts and hacked accounts.", href: "https://www.facebook.com/help/" },
      { name: "Instagram — report", detail: "Report harassment, impersonation, hacked accounts.", href: "https://help.instagram.com/" },
      { name: "TikTok — report", detail: "Report harassment and fake accounts.", href: "https://support.tiktok.com/" },
      { name: "X (Twitter) — report", detail: "Report abusive behaviour and impersonation.", href: "https://help.x.com/en/safety-and-security" },
    ],
  },
  {
    title: "Support for women",
    icon: "handshake",
    items: [
      {
        name: "Sauti 116 child helpline",
        detail: "Free helpline if you are under 18 and someone is abusing or threatening you.",
        phone: "116",
        verify: true,
      },
      {
        name: "FIDA Uganda",
        detail: "Legal aid and support for women.",
        href: "https://fidauganda.org/",
        verify: true,
      },
      {
        name: "Women of Uganda Network (WOUGNET)",
        detail: "Women's digital rights and online safety.",
        href: "https://wougnet.org/",
        verify: true,
      },
      {
        name: "Unwanted Witness",
        detail: "Digital rights and privacy in Uganda.",
        href: "https://www.unwantedwitness.org/",
        verify: true,
      },
    ],
  },
];

export const LAWS = [
  {
    name: "Computer Misuse Act (2011, amended 2022)",
    plain: "Makes online harassment, cyber stalking, and sending threatening or indecent messages crimes in Uganda.",
  },
  {
    name: "Data Protection and Privacy Act (2019)",
    plain: "Companies and apps must protect your personal data and cannot share your contacts or details without your consent.",
  },
];

// ── Common scams in Uganda ──────────────────────────────────────────────────
export type ScamPattern = {
  id: string;
  icon: IconName;
  title: string;
  how: string;
  signs: string[];
  doNow: string[];
  example: string; // demo message — fictional names, numbers masked
};

export const SCAM_PATTERNS: ScamPattern[] = [
  {
    id: "wrong-transfer",
    icon: "money",
    title: "\"I sent you money by mistake\"",
    how: "You get a fake mobile money SMS saying money arrived, then a call or message begging you to send it back. No money ever arrived.",
    signs: ["The 'payment' SMS comes from a normal phone number, not MTN or Airtel", "Your real balance did not go up", "They push you to act fast"],
    doNow: ["Check your balance by dialling your network's mobile money menu", "Do not send any money back", "A real mistaken payment can only be reversed by MTN or Airtel — tell the person to call them"],
    example: "Hello dear, I have mistakenly sent you UGX 150,000 on your Mobile Money. Please kindly send it back to 07XX XXX XXX, it is my school fees. God bless you.",
  },
  {
    id: "fake-promo",
    icon: "gift",
    title: "Fake prizes and promotions",
    how: "A message says you won a prize from MTN, Airtel or a big company. To claim it you must pay a 'fee' or share your PIN or a code.",
    signs: ["You never entered any competition", "They ask for a fee, your PIN or a code", "Spelling mistakes and too many capital letters"],
    doNow: ["Never share your PIN or any code sent to your phone", "Do not pay a fee to claim a prize", "Report the number to your network"],
    example: "CONGRATULATIONS!! Your number has WON UGX 5,000,000 in the MTN Mega Promotion. To claim, send your MM PIN and UGX 20,000 processing fee to 07XX XXX XXX now.",
  },
  {
    id: "job-abroad",
    icon: "plane",
    title: "Fake jobs abroad and visa agents",
    how: "An 'agent' offers a well-paid job in Dubai, Saudi Arabia or Qatar and asks for registration, medical or visa fees. Some of these lead to trafficking.",
    signs: ["You must pay before you get a contract", "The company is not on the government's list of licensed agencies", "They ask for your passport early"],
    doNow: ["Do not pay or hand over your passport", "Check the agency with the Ministry of Gender, Labour and Social Development", "Talk to someone you trust before you travel"],
    example: "URGENT VACANCY: Housemaids & Waitresses needed in Dubai. Salary $900/month. Free visa & ticket! Pay only UGX 350,000 registration today to secure your slot. WhatsApp 07XX XXX XXX.",
  },
  {
    id: "loan-app",
    icon: "banknote",
    title: "Loan apps that shame you",
    how: "A quick loan app reads your contacts, then sends insulting messages to your family and friends when you are late paying.",
    signs: ["The app asks to read all your contacts and photos", "Very high interest", "Threats to 'expose' you"],
    doNow: ["Do not install loan apps that ask for your contacts", "Screenshot every threatening message", "Report the app to the Personal Data Protection Office"],
    example: "ATTENTION: This is to inform all contacts of Sarah N. that she is a THIEF who refused to pay her loan. Share this message. You are her guarantor.",
  },
  {
    id: "hacked-relative",
    icon: "users",
    title: "A relative's hacked WhatsApp",
    how: "A message from a friend or relative's real number asks for urgent money or for a 6-digit code. Their account was stolen.",
    signs: ["They ask for money urgently and won't call", "They ask for a code sent to your phone", "The writing doesn't sound like them"],
    doNow: ["Call the person on a normal phone call to check", "Never share a WhatsApp code — it lets them steal YOUR account too", "Turn on WhatsApp two-step verification"],
    example: "Hi sis, I'm stuck at the hospital and my phone is off, use this number. Please send me 200k on 07XX XXX XXX urgently, I'll refund tomorrow. Also I sent you a code by mistake, please send it to me.",
  },
  {
    id: "sim-swap",
    icon: "signal",
    title: "SIM swap",
    how: "A criminal gets a new SIM card with your number, then uses it to empty your mobile money and take over your accounts.",
    signs: ["Your phone suddenly has no network for no reason", "You get messages about a SIM replacement you didn't ask for", "Someone calls 'from customer care' asking for your details"],
    doNow: ["Go to your network's service centre at once with your National ID", "Ask them to block the SIM and your mobile money", "Never give your details to someone who calls you"],
    example: "Dear customer, your SIM card will be blocked today due to NIN verification. Reply with your full name, NIN and Mobile Money PIN to keep your line active.",
  },
  {
    id: "fake-grant",
    icon: "graduation",
    title: "Fake grants, scholarships and NGO funding",
    how: "An offer of a scholarship, youth fund or NGO grant that first needs an 'application' or 'processing' fee.",
    signs: ["You must pay to receive free money", "Pressure to apply today", "Only a WhatsApp number, no real office"],
    doNow: ["Real grants do not charge fees", "Look up the organisation yourself", "Ask a teacher or local leader"],
    example: "Women Empowerment Grant 2026: You have been selected to receive UGX 3,000,000 for your business. Pay UGX 50,000 processing fee to 07XX XXX XXX to receive your funds within 24hrs.",
  },
  {
    id: "sextortion",
    icon: "lockKeyhole",
    title: "Sextortion",
    how: "Someone threatens to share intimate photos or videos of you unless you pay or send more. It is a crime and it is not your fault.",
    signs: ["Threats to send photos to your family or post them", "Demands for money or more photos", "A new 'friend' who quickly asked for photos"],
    doNow: ["Do not pay — paying usually leads to more demands", "Screenshot everything and do not delete the chat", "Report to the police, and talk to someone you trust"],
    example: "I have your video. Send UGX 500,000 to 07XX XXX XXX by tonight or I will send it to all your Facebook friends and your church group.",
  },
];

// ── Fallback rules (used when the AI is not available) ──────────────────────
// Keywords are matched at the START of a word, so "kill" won't match "skills".
export const SEVERITY_KEYWORDS: { level: "critical" | "high" | "medium"; keywords: string[] }[] = [
  {
    level: "critical",
    keywords: [
      "threat", "kill", "hurt", "physical", "address leaked", "home address",
      "my location", "blackmail", "sextortion", "nude", "naked", "intimate",
      "my video", "my photos", "child", "money stolen", "emptied my",
      "financial loss", "life in danger", "weapon", "sim swap", "trafficking",
    ],
  },
  {
    level: "high",
    keywords: [
      "hacked", "account compromis", "locked out", "cannot access",
      "password changed", "doxx", "personal information", "national id",
      "my nin", "nira", "impersonat", "fake account", "stalk", "following me",
      "tracking", "loan app", "my contacts", "shame", "passport",
      "shared my pin", "gave my pin",
    ],
  },
  {
    level: "medium",
    keywords: [
      "phishing", "suspicious link", "scam", "fraud", "spam", "harass",
      "abusive", "insult", "threatening message", "unknown login",
      "mobile money", "momo", "airtel money", "sent by mistake",
      "mistakenly sent", "send it back", "promotion", "prize", "you have won",
      "job abroad", "dubai", "saudi", "qatar", "visa", "registration fee",
      "processing fee", "grant", "scholarship",
    ],
  },
];

/** True if `text` contains `keyword` starting at a word boundary. */
export function hasKeyword(text: string, keyword: string): boolean {
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`\\b${escaped}`, "i").test(text);
}

// ── Context for AI prompts ──────────────────────────────────────────────────
export const AI_CONTEXT = `Context: the user lives in Uganda. People pay with mobile money
(MTN MoMo, Airtel Money). The national ID number is called the NIN (issued by NIRA).
Common scams in Uganda:
${SCAM_PATTERNS.map((s) => `- ${s.title}: ${s.how}`).join("\n")}
Where to get help: Uganda Police (emergency 999 or 112), the mobile money provider's
customer care (number on the SIM pack or in the official app), Uganda Communications
Commission for scam SMS, Personal Data Protection Office for misuse of personal data.
Never invent phone numbers or links. Never tell the user to call a number found
inside a suspicious message.`;
