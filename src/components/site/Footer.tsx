import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUp01Icon } from "@hugeicons/core-free-icons";
import { Wordmark } from "@/components/ui/Wordmark";
import { cn } from "@/lib/cn";

interface FooterLinkItem {
  label: string;
  href: string;
}

interface FooterGroup {
  title: string;
  links: FooterLinkItem[];
}

const SUBLEASE_FOOTER_GROUPS: FooterGroup[] = [
  {
    title: "Plans",
    links: [
      { label: "Spotify Premium", href: "#pricing" },
      { label: "YouTube Premium", href: "#pricing" },
      { label: "Apple One", href: "#pricing" },
      { label: "Canva Pro", href: "#pricing" },
    ],
  },
  {
    title: "Access & Billing",
    links: [
      { label: "Instant Delivery", href: "#features" },
      { label: "Multi-Month Plans", href: "#pricing" },
      { label: "Renewal Reminders", href: "#faq" },
    ],
  },
  {
    title: "Support & Policy",
    links: [
      { label: "Replacement Guarantee", href: "#guarantee" },
      { label: "How It Works", href: "#features" },
      { label: "FAQ", href: "#faq" },
      { label: "Dashboard", href: "#demo" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About SubLease", href: "#features" },
      { label: "Terms of Service", href: "#faq" },
      { label: "Privacy Policy", href: "#faq" },
      { label: "Contact Support", href: "#cta" },
    ],
  },
];

export function Footer() {
  return (
    <footer
      id="footer"
      className="border-t border-[#cfe0d5] bg-[#f3f7f4] text-[#122118]"
    >
      <div className="shell">
        {/* Top bar: Wordmark, tagline & back-to-top */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-7">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Wordmark
              markClassName="text-[#15803d]"
              textClassName="text-[#122118]"
            />
            <span
              className="hidden h-3 w-px bg-[#cfe0d5] sm:block"
              aria-hidden="true"
            />
            <p className="text-[11px] leading-none text-[#3b4d42]">
              Verified subscription seats, managed directly.
            </p>
          </div>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-[11px] leading-none text-[#3b4d42] transition-colors hover:text-[#14532d]"
          >
            Back to top
            <HugeiconsIcon
              icon={ArrowUp01Icon}
              size={12}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </a>
        </div>

        {/* 4-column link directory */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-[#cfe0d5] py-12 sm:grid-cols-4 sm:gap-0">
          {SUBLEASE_FOOTER_GROUPS.map((group, index) => (
            <div
              key={group.title}
              className={cn(
                "sm:border-l sm:border-[#cfe0d5] sm:px-5",
                index === 0 && "sm:border-l-0 sm:pl-0",
              )}
            >
              <p className="flex items-center gap-2 text-[10px] leading-none text-[#3b4d42]/80">
                {group.title}
              </p>

              <ul className="mt-5 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[12.5px] leading-[1.5] text-[#3b4d42] transition-colors duration-200 hover:text-[#14532d]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Large muted display watermark */}
        <div className="border-t border-[#cfe0d5] pb-3 pt-12">
          <p
            aria-hidden="true"
            className="select-none text-center text-[clamp(4.5rem,22vw,11.5rem)] font-medium leading-[1] tracking-[-0.06em] text-[#14532d]/[0.07]"
          >
            SubLease
          </p>
        </div>

        {/* Bottom metadata bar */}
        <div className="flex flex-col gap-3 border-t border-[#cfe0d5] py-6 text-[10.5px] leading-none text-[#3b4d42]/80 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 SubLease. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}