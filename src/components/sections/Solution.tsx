import type { ComponentProps, ReactNode } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Calendar03Icon,
  CheckmarkCircle02Icon,
  FlashIcon,
  Shield01Icon,
  UserCheck01Icon,
} from "@hugeicons/core-free-icons";
import { Kicker } from "@/components/ui/Kicker";
import { cn } from "@/lib/cn";

interface FeatureCardProps {
  id?: string;
  index: string;
  category: string;
  icon: ComponentProps<typeof HugeiconsIcon>["icon"];
  title: string;
  body: string;
  className?: string;
  children: ReactNode;
}

function FeatureCard({
  id,
  index,
  category,
  icon,
  title,
  body,
  className,
  children,
}: FeatureCardProps) {
  return (
    <article
      id={id}
      className={cn(
        "group relative isolate flex flex-col overflow-hidden rounded-[28px] border border-[#cfe0d5] bg-[#f3f7f4]/75 p-6 transition-colors duration-300 hover:bg-[#e8f1eb] sm:p-8",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 -z-10 size-60 rounded-full bg-[#15803d]/10 blur-3xl"
      />

      <div className="flex items-start justify-between gap-4">
        <p className="flex items-center gap-2 text-[9.5px] leading-none text-[#3b4d42]/80">
          <span className="num">{index}</span>
          <span aria-hidden="true" className="h-px w-4 bg-[#b7cfbf]" />
          {category}
        </p>
        <HugeiconsIcon
          icon={icon}
          size={20}
          strokeWidth={1.5}
          className="shrink-0 text-[#122118]/60 transition-colors duration-300 group-hover:text-[#14532d]"
        />
      </div>

      <h3 className="mt-12 max-w-[22ch] text-[clamp(1.3rem,1.15rem+0.5vw,1.45rem)] leading-[1.12] tracking-[-0.035em] text-[#122118]">
        {title}
      </h3>
      <p className="mt-3 max-w-[46ch] text-[13px] leading-[1.6] text-[#3b4d42]">
        {body}
      </p>

      <div className="mt-auto pt-8">{children}</div>
    </article>
  );
}

function InstantDeliveryVisual() {
  return (
    <div className="rounded-2xl border border-[#cfe0d5] bg-white/85 p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#122118] px-2.5 py-1.5 text-[9.5px] leading-none text-[#f3f7f4]">
          <span className="size-1.5 rounded-full bg-[#22c55e]" />
          Spotify · Family Invite Ready
        </span>
        <span className="num rounded-full border border-[#cfe0d5] bg-[#f3f7f4] px-2.5 py-1 text-[9.5px] leading-none text-[#14532d]">
          Delivered in 14s
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#e2ece5] pt-2.5 text-[9.5px] leading-none text-[#3b4d42]">
        <span>Netflix · Profile PIN-04</span>
        <span className="num text-[#122118]">Active · 30d left</span>
      </div>
    </div>
  );
}

function PersonalSafetyVisual() {
  return (
    <div className="rounded-2xl border border-[#cfe0d5] bg-white/85 p-4">
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 text-[9.5px] leading-none text-[#3b4d42]">
          <HugeiconsIcon
            icon={UserCheck01Icon}
            size={13}
            strokeWidth={1.7}
            className="text-[#15803d]"
          />
          Personal account kept
        </span>
        <span className="num text-[9px] leading-none text-[#15803d]">
          0 passwords shared
        </span>
      </div>

      <dl className="mt-3.5 space-y-2 border-t border-[#e2ece5] pt-3 text-[9.5px] leading-none">
        <div className="flex items-center justify-between gap-3">
          <dt className="text-[#3b4d42]">Playlists &amp; library</dt>
          <dd className="num text-[#122118]">Untouched</dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="text-[#3b4d42]">Watch &amp; edit history</dt>
          <dd className="num text-[#122118]">Private</dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="text-[#3b4d42]">Host credentials</dt>
          <dd className="num text-[#15803d]">Not required</dd>
        </div>
      </dl>
    </div>
  );
}

function ReplacementGuaranteeVisual() {
  return (
    <div className="rounded-2xl bg-[#07140d] p-4 font-mono text-[10.5px] leading-[1.7] text-[#f3f7f4]/80">
      <div className="flex items-center justify-between gap-3 pb-2 text-[8.5px] leading-none text-[#f3f7f4]/50">
        <span>LEASE SHIELD · MASTER ACCOUNT</span>
        <span className="num text-[#86efac]">ACTIVE</span>
      </div>

      <div className="space-y-1.5 border-y border-white/10 py-2.5 text-[10px]">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[#86efac]">seat_status</span>
          <span className="num text-white">&quot;verified_slot&quot;</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[#86efac]">interruption_cover</span>
          <span className="num text-white">&quot;instant_reprovision&quot;</span>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between gap-3 pt-1 text-[8.5px] leading-none text-[#f3f7f4]/55">
        <span className="inline-flex items-center gap-1">
          <HugeiconsIcon
            icon={CheckmarkCircle02Icon}
            size={12}
            strokeWidth={1.8}
            className="text-[#22c55e]"
          />
          Covered for full lease term
        </span>
        <span className="text-[#86efac]">₦0 extra</span>
      </div>
    </div>
  );
}

function DurationsAndRailsVisual() {
  return (
    <div className="rounded-2xl border border-[#cfe0d5] bg-white/85 p-3.5">
      <div className="flex flex-wrap items-center gap-1.5">
        {["1 Month", "3 Months · Save", "6 Months · Best value"].map(
          (term, index) => (
            <span
              key={term}
              className={cn(
                "rounded-full border px-2.5 py-1.5 text-[9.5px] leading-none",
                index === 1
                  ? "border-[#122118] bg-[#122118] text-[#f3f7f4]"
                  : "border-[#cfe0d5] bg-[#f3f7f4] text-[#3b4d42]",
              )}
            >
              {term}
            </span>
          ),
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#e2ece5] pt-2.5 text-[9px] leading-none text-[#3b4d42]">
        <span>Bank Transfer · Card · USSD</span>
        <span className="num text-[#122118]">USDT · USDC (5 chains)</span>
      </div>
    </div>
  );
}

export function Solution() {
  return (
    <section id="features" className="scroll-mt-24 py-section">
      <div className="shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Kicker index="04">The platform</Kicker>
            <h2 className="mt-6 max-w-[22ch] text-[clamp(2.1rem,1.6rem+1.9vw,3.2rem)] leading-[1.03] tracking-[-0.045em] text-[#122118]">
              Everything you need for reliable subscription slots.
            </h2>
          </div>
          <p className="max-w-[320px] text-[11.5px] leading-[1.6] text-[#3b4d42] lg:text-right">
            Operator-owned master accounts, clear lease durations, and fast
            delivery without middleman guesswork.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          <FeatureCard
            index="01"
            category="Instant Delivery"
            icon={FlashIcon}
            title="Your slot is ready in seconds."
            body="Pick your plan and duration, pay, and your official family invite link or PIN-locked profile appears in your dashboard right away."
            className="lg:col-span-7 lg:min-h-[356px]"
          >
            <InstantDeliveryVisual />
          </FeatureCard>

          <FeatureCard
            index="02"
            category="Personal Account Safety"
            icon={Shield01Icon}
            title="Keep your own login and history."
            body="Family and team invites go to your personal account, so your playlists, watch history, and files stay yours. No password sharing."
            className="lg:col-span-5 lg:min-h-[356px]"
          >
            <PersonalSafetyVisual />
          </FeatureCard>

          <FeatureCard
            id="guarantee"
            index="03"
            category="Replacement Guarantee"
            icon={CheckmarkCircle02Icon}
            title="If your seat stops working, we replace it fast."
            body="SubLease owns the master accounts directly, so any seat interruption gets a fast replacement for the rest of your lease period instead of support runarounds."
            className="scroll-mt-28 lg:col-span-5 lg:min-h-[330px]"
          >
            <ReplacementGuaranteeVisual />
          </FeatureCard>

          <FeatureCard
            index="04"
            category="Flexible Durations & Rails"
            icon={Calendar03Icon}
            title="Lease for 1, 3, or 6 months."
            body="Choose short or multi-month durations, with discounts on longer terms. Pay by bank transfer, card, USSD, or USDT/USDC."
            className="lg:col-span-7 lg:min-h-[330px]"
          >
            <DurationsAndRailsVisual />
          </FeatureCard>
        </div>
      </div>
    </section>
  );
}