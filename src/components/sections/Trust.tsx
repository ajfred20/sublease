"use client";

import type { ReactNode } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn } from "@/lib/cn";

export interface BrandBadgeItem {
  id: string;
  name: string;
  domain: string;
  tiltClass: string;
  fallbackText: string;
  /** Optional custom logo node/component; falls back to BrandLogo when omitted */
  brandLogo?: ReactNode;
}

const SUBSCRIPTION_APPS: BrandBadgeItem[] = [
  {
    id: "spotify",
    name: "Spotify",
    domain: "spotify.com",
    tiltClass: "-rotate-6 -translate-y-0.5",
    fallbackText: "SP",
  },
  {
    id: "youtube",
    name: "YouTube Premium",
    domain: "youtube.com",
    tiltClass: "rotate-3 translate-y-0.5",
    fallbackText: "YT",
  },
  {
    id: "apple-one",
    name: "Apple One",
    domain: "apple.com",
    tiltClass: "rotate-6 -translate-y-0.5",
    fallbackText: "AP",
  },
];

const SECONDARY_APPS_AND_RAILS: BrandBadgeItem[] = [
  {
    id: "canva",
    name: "Canva Pro",
    domain: "canva.com",
    tiltClass: "-rotate-6 translate-y-0.5",
    fallbackText: "CV",
  },
  {
    id: "netflix",
    name: "Netflix",
    domain: "netflix.com",
    tiltClass: "rotate-2 -translate-y-0.5",
    fallbackText: "NF",
  },
  {
    id: "paystack",
    name: "Paystack",
    domain: "paystack.com",
    tiltClass: "rotate-6 translate-y-0.5",
    fallbackText: "PS",
  },
];

function LogoBadge({ item }: { item: BrandBadgeItem }) {
  const logoElement = item.brandLogo ?? (
    <BrandLogo
      domain={item.domain}
      name={item.name}
      size={32}
      className="h-full w-full rounded-[8px] bg-transparent"
      imgClassName="rounded-[8px] object-contain"
    />
  );

  return (
    <span
      title={item.name}
      aria-label={item.name}
      className={cn(
        "relative inline-flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-[12px] border border-[#cfe0d5] bg-white p-1.5 shadow-[0_8px_20px_-6px_rgba(7,20,13,0.3)] transition-transform duration-200 hover:z-10 hover:scale-110 sm:size-11 sm:rounded-[13px]",
        item.tiltClass,
      )}
    >
      {logoElement}
    </span>
  );
}

function BadgeCluster({ items }: { items: BrandBadgeItem[] }) {
  return (
    <span className="mx-2 inline-flex -space-x-2.5 align-middle">
      {items.map((item) => (
        <LogoBadge key={item.id} item={item} />
      ))}
    </span>
  );
}

export function Trust() {
  return (
    <section
      id="trust"
      className="scroll-mt-24 border-y border-[#cfe0d5] bg-[#f3f7f4] py-section text-[#122118]"
    >
      <div className="shell">
        <div className="mx-auto max-w-[920px] text-center">
          <p className="text-[clamp(1.65rem,1.25rem+1.85vw,2.75rem)] font-medium leading-[1.28] tracking-[-0.035em] text-[#122118]">
            Direct master accounts for everyday apps
            <BadgeCluster items={SUBSCRIPTION_APPS} />
            every subscription pool is funded and managed in-house across{" "}
            <span className="text-[#14532d]">Spotify</span>,{" "}
            <span className="text-[#14532d]">YouTube Premium</span>,{" "}
            <span className="text-[#14532d]">Apple One</span>,{" "}
            <span className="text-[#14532d]">Canva Pro</span>, and{" "}
            <span className="text-[#14532d]">Netflix</span>
            <BadgeCluster items={SECONDARY_APPS_AND_RAILS} />
            . Checkout is in Naira via{" "}
            <span className="text-[#14532d]">Paystack</span>, or in{" "}
            <span className="num font-semibold text-[#15803d]">
              USDT and USDC
            </span>
            .
          </p>
        </div>
      </div>
    </section>
  );
}