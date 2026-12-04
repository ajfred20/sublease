export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
] as const satisfies readonly NavLink[];

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterGroup {
  title: string;
  links: readonly FooterLink[];
}

export const FOOTER_GROUPS = [
  {
    title: "Product",
    links: [
      { label: "Checkout", href: "#demo" },
      { label: "Payment Links", href: "#features" },
      { label: "API & Webhooks", href: "#developers" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Supported Chains",
    links: [
      { label: "Polygon", href: "#trust" },
      { label: "TRON", href: "#trust" },
      { label: "Base", href: "#trust" },
      { label: "BNB Chain", href: "#trust" },
      { label: "Solana", href: "#trust" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Documentation", href: "#developers" },
      { label: "Sandbox Status", href: "#demo" },
      { label: "API Reference", href: "#developers" },
      { label: "Security", href: "#faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Sublease", href: "#top" },
      { label: "Terms of Service", href: "#top" },
      { label: "Privacy Policy", href: "#top" },
      { label: "Contact Support", href: "#faq" },
    ],
  },
] as const satisfies readonly FooterGroup[];

export interface Wallet {
  name: string;
  note: string;
}

export const WALLETS = [
  { name: "MetaMask", note: "Browser · Mobile" },
  { name: "Trust Wallet", note: "Mobile · Extension" },
  { name: "Phantom", note: "Browser · Mobile" },
] as const satisfies readonly Wallet[];

export interface Faq {
  question: string;
  answer: string;
}

export const FAQS = [
  {
    question: "Do I have to share my personal password?",
    answer:
      "No. For invite-based plans like Spotify, YouTube Premium, Apple One, and Canva Pro, you accept an official invite on your own account. Shared profile plans give you a dedicated profile with your own 4-digit PIN.",
  },
  {
    question: "How fast do I get access after paying?",
    answer:
      "Access is provisioned immediately once payment confirms. Your invite link or profile login details appear straight in your dashboard.",
  },
  {
    question: "What happens when my lease period ends?",
    answer:
      "You get a reminder 3 days before your seat expires so you can renew with one click or let the lease close cleanly.",
  },
  {
    question:
      "What is your refund and replacement policy?",
    answer:
      "Digital seats and credentials are delivered right away, so completed deliveries are non-refundable. Every seat includes an instant free replacement guarantee throughout your paid lease period.",
  },
] as const satisfies readonly Faq[];

export interface PainPoint {
  value: string;
  label: string;
  detail: string;
}

