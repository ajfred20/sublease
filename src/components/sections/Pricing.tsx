"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
  SparklesIcon,
} from "@hugeicons/core-free-icons";
import { Kicker } from "@/components/ui/Kicker";
import { cn } from "@/lib/cn";

type DurationKey = "1m" | "3m" | "6m";

interface DurationOption {
  key: DurationKey;
  label: string;
  months: number;
  discount: number; // e.g. 0.1 = 10% off
  badge?: string;
}

interface PlanTier {
  id: string;
  name: string;
  monthlyBaseNgn: number;
  tagline: string;
  featured?: boolean;
  badge?: string;
  ctaLabel: string;
  features: string[];
}

const DURATIONS: DurationOption[] = [
  { key: "1m", label: "1 Month", months: 1, discount: 0 },
  {
    key: "3m",
    label: "3 Months",
    months: 3,
    discount: 0.1,
    badge: "Save 10%",
  },
  {
    key: "6m",
    label: "6 Months",
    months: 6,
    discount: 0.2,
    badge: "Save 20%",
  },
];

const PLANS: PlanTier[] = [
  {
    id: "spotify",
    name: "Spotify Premium",
    monthlyBaseNgn: 900,
    tagline: "Ad-free music & offline downloads on your personal account.",
    ctaLabel: "Lease Spotify Slot",
    features: [
      "Official Family plan email invite",
      "Keep your own login, playlists & Wrapped",
      "Zero password sharing required",
      "Instant dashboard invite delivery",
      "Free replacement guarantee for full lease",
    ],
  },
  {
    id: "youtube-premium",
    name: "YouTube Premium",
    monthlyBaseNgn: 1000,
    tagline: "Ad-free videos, background play & YouTube Music included.",
    featured: true,
    badge: "Most popular",
    ctaLabel: "Lease YouTube Slot",
    features: [
      "Everything on your own Google account",
      "Ad-free 4K playback across mobile & TV",
      "YouTube Music Premium unlocked",
      "Background play & offline downloads",
      "Operator-owned master account protection",
      "72-hour renewal reminder before expiry",
    ],
  },
  {
    id: "apple-one",
    name: "Apple One",
    monthlyBaseNgn: 1300,
    tagline: "Apple Music, Apple TV+, Apple Arcade & shared iCloud+ storage.",
    ctaLabel: "Lease Apple One Slot",
    features: [
      "Direct Apple ID Family Sharing invite",
      "Apple Music lossless & spatial audio",
      "Apple TV+ originals & Apple Arcade",
      "Private personal Apple ID — never shared",
      "Pay via Naira transfer, card, or USDT/USDC",
    ],
  },
];

function formatNaira(amount: number): string {
  return `₦${Math.round(amount).toLocaleString("en-NG")}`;
}

export function Pricing() {
  const [selectedDuration, setSelectedDuration] = useState<DurationKey>("1m");

  const activeDuration =
    DURATIONS.find((d) => d.key === selectedDuration) ?? DURATIONS[0];

  return (
    <section
      id="pricing"
      className="relative isolate scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#f3f7f4] via-[#e6f2ea] to-[#cfe5d6] py-section"
    >
      {/* Subtle forest glow behind cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 mx-auto h-[420px] max-w-[960px] rounded-full bg-[#22c55e]/15 blur-3xl"
      />

      <div className="shell">
        {/* Centered Header + Duration Pill Switcher */}
        <div className="mx-auto max-w-[680px] text-center">
          

          <h2 className="mt-6 text-[clamp(2.1rem,1.6rem+1.9vw,3.2rem)] leading-[1.03] tracking-[-0.045em] text-[#122118]">
            Clear monthly seat pricing.
          </h2>

          <p className="mx-auto mt-5 max-w-[540px] text-[14.5px] leading-[1.7] text-[#3b4d42]">
            No hidden markups or surprise renewals. Lease a slot from{" "}
            <strong className="font-medium text-[#122118]">
              ₦900/month on Spotify
            </strong>
            ,{" "}
            <strong className="font-medium text-[#122118]">
              ₦1,000/month on YouTube Premium
            </strong>
            , or{" "}
            <strong className="font-medium text-[#122118]">
              ₦1,300/month on Apple One
            </strong>
            . Bundle 3 or 6 months for extra savings.
          </p>

          {/* Duration Toggle Pill */}
          <div
            role="group"
            aria-label="Select lease duration"
            className="mt-8 inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-[#cfe0d5] bg-white/90 p-1.5 shadow-sm backdrop-blur-sm"
          >
            {DURATIONS.map((option) => {
              const isSelected = option.key === selectedDuration;
              return (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => setSelectedDuration(option.key)}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[12px] font-medium leading-none transition-all duration-200",
                    isSelected
                      ? "bg-[#14532d] text-white shadow-sm"
                      : "text-[#3b4d42] hover:text-[#122118]",
                  )}
                >
                  <span>{option.label}</span>
                  {option.badge && (
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[10px] font-medium leading-none",
                        isSelected
                          ? "bg-[#22c55e]/25 text-[#dcfce7]"
                          : "bg-[#dcfce7] text-[#14532d]",
                      )}
                    >
                      {option.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Pricing Cards (Center Card Elevated & Highlighted) */}
        <div className="mx-auto mt-12 grid max-w-[1080px] items-stretch gap-6 lg:mt-14 lg:grid-cols-3 lg:items-center lg:gap-5">
          {PLANS.map((plan) => {
            const effectiveMonthly =
              plan.monthlyBaseNgn * (1 - activeDuration.discount);
            const totalBilled = effectiveMonthly * activeDuration.months;
            const isFeatured = Boolean(plan.featured);

            return (
              <article
                key={plan.id}
                className={cn(
                  "relative flex flex-col rounded-[28px] p-6 transition-all duration-300 sm:p-8",
                  isFeatured
                    ? "border border-[#15803d] bg-gradient-to-b from-[#14532d] via-[#0f3d21] to-[#07140d] text-white shadow-[0_32px_80px_-24px_rgba(7,20,13,0.55)] lg:-my-4 lg:py-10"
                    : "border border-[#cfe0d5] bg-white/95 text-[#122118] shadow-[0_18px_45px_-28px_rgba(7,20,13,0.18)] backdrop-blur-sm",
                )}
              >
                {/* Top Row: Plan Name + Optional Featured Pill */}
                <div className="flex items-center justify-between gap-3">
                  <h3
                    className={cn(
                      "text-[15px] font-semibold tracking-[-0.02em]",
                      isFeatured ? "text-white" : "text-[#14532d]",
                    )}
                  >
                    {plan.name}
                  </h3>

                  {plan.badge && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-medium leading-none text-[#dcfce7]">
                      <HugeiconsIcon
                        icon={SparklesIcon}
                        size={11}
                        strokeWidth={1.8}
                      />
                      {plan.badge}
                    </span>
                  )}
                </div>

                {/* Price Readout */}
                <div className="mt-5 flex items-baseline gap-1.5">
                  <span
                    className={cn(
                      "num text-[clamp(2.45rem,2rem+1.2vw,3.1rem)] font-semibold leading-none tracking-[-0.045em]",
                      isFeatured ? "text-white" : "text-[#122118]",
                    )}
                  >
                    {formatNaira(effectiveMonthly)}
                  </span>
                  <span
                    className={cn(
                      "text-[12px] leading-none",
                      isFeatured ? "text-white/75" : "text-[#3b4d42]",
                    )}
                  >
                    / month
                  </span>
                </div>

                {/* Billing Sub-caption */}
                <p
                  className={cn(
                    "num mt-2 text-[11px] leading-none",
                    isFeatured ? "text-[#86efac]" : "text-[#15803d]",
                  )}
                >
                  {activeDuration.months === 1
                    ? "Billed monthly · No auto-trap"
                    : `${formatNaira(totalBilled)} billed for ${activeDuration.months} months`}
                </p>

                <p
                  className={cn(
                    "mt-4 text-[13px] leading-[1.55]",
                    isFeatured ? "text-white/80" : "text-[#3b4d42]",
                  )}
                >
                  {plan.tagline}
                </p>

                {/* Feature Checklist */}
                <ul
                  className={cn(
                    "mt-6 space-y-3 border-t pt-6 text-[12.5px] leading-[1.45]",
                    isFeatured
                      ? "border-white/15 text-white/90"
                      : "border-[#e3ede6] text-[#28382f]",
                  )}
                >
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <HugeiconsIcon
                        icon={CheckmarkCircle02Icon}
                        size={16}
                        strokeWidth={1.8}
                        className={cn(
                          "mt-0.5 shrink-0",
                          isFeatured ? "text-[#4ade80]" : "text-[#15803d]",
                        )}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Pill CTA Button */}
                <div className="mt-8 pt-2">
                  <a
                    href={`#checkout-${plan.id}`}
                    className={cn(
                      "inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-[13px] font-medium transition-all duration-200",
                      isFeatured
                        ? "bg-[#22c55e] text-[#07140d] shadow-sm hover:bg-[#4ade80]"
                        : "border border-[#cfe0d5] bg-[#f3f7f4] text-[#122118] hover:border-[#14532d] hover:bg-[#14532d] hover:text-white",
                    )}
                  >
                    <span>{plan.ctaLabel}</span>
                    <HugeiconsIcon
                      icon={ArrowRight01Icon}
                      size={15}
                      strokeWidth={1.8}
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Note for Canva Pro & Netflix */}
        <p className="mt-8 text-center text-[12px] text-[#3b4d42]">
          Need <strong className="font-medium text-[#122118]">Canva Pro</strong>{" "}
          (from <span className="num">₦2,800/mo</span>) or{" "}
          <strong className="font-medium text-[#122118]">Netflix</strong> (from{" "}
          <span className="num">₦2,200/mo</span>)? All 5 plans are available in
          your dashboard right after sign-up.
        </p>
      </div>
    </section>
  );
}