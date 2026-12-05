"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  SidebarLeft01Icon,
  Search01Icon,
  EyeIcon,
  Copy01Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Wordmark } from "@/components/ui/Wordmark";
import { cn } from "@/lib/cn";

export type DashboardNavId =
  | "overview"
  | "slots"
  | "invites"
  | "renewals"
  | "payments"
  | "replacements";

export interface DashboardStat {
  id: string;
  label: string;
  value: string;
  accent?: "brand" | "ink";
  helper?: string;
}

export interface MonthlySpendPoint {
  month: string;
  amountNgn: number;
  /** Dot height in the mini cadence chart (e.g. 1–10) */
  dots: number;
  highlight?: boolean;
}

export interface SlotHealthStats {
  activeSlots: number;
  verifiedPct: number;
  expiringSoonPct: number;
  replacementCoveredPct: number;
}

export interface LeaseOption {
  id: string;
  title: string;
  price: string;
  term: string;
  note: string;
  cta: string;
}

export interface LeasedSlotItem {
  id: string;
  service: string;
  domain: string;
  accessType: string;
  renewalDate: string;
  status: "Active" | "Expiring" | "Replaced";
  /** Backend dev: pass invite URL or PIN from your vault/API */
  accessSecret?: string;
}

export interface SubleaseDashboardProps {
  /** Backend dev: pass the signed-in user's name or email */
  userName?: string;
  stats?: DashboardStat[];
  monthlySpend?: MonthlySpendPoint[];
  health?: SlotHealthStats;
  leaseOptions?: LeaseOption[];
  slots?: LeasedSlotItem[];
  /** Backend dev: hook up to Paystack or USDT/USDC checkout */
  onStartLease?: (option: LeaseOption) => void | Promise<void>;
  /** Backend dev: hook up to your slot renewal endpoint */
  onRenewSlot?: (slot: LeasedSlotItem) => void | Promise<void>;
  /** Backend dev: hook up to your fast slot replacement endpoint */
  onRequestSwap?: (slot: LeasedSlotItem) => void | Promise<void>;
}

const DEFAULT_SLOTS: LeasedSlotItem[] = [
  {
    id: "slot-spotify",
    service: "Spotify Duo / Family",
    domain: "spotify.com",
    accessType: "Family Invite Link",
    renewalDate: "Jan 18, 2027",
    status: "Active",
    accessSecret: "https://sublease.app/invite/sp-duo-8821",
  },
  {
    id: "slot-youtube",
    service: "YouTube Premium",
    domain: "youtube.com",
    accessType: "Family Group Invite",
    renewalDate: "Jan 04, 2027",
    status: "Active",
    accessSecret: "https://sublease.app/invite/yt-fam-3104",
  },
  {
    id: "slot-netflix",
    service: "Netflix 4K Slot",
    domain: "netflix.com",
    accessType: "PIN-Locked Profile",
    renewalDate: "Dec 22, 2026",
    status: "Active",
    accessSecret: "Profile: Slot 02 · PIN: 7391",
  },
];

const DEFAULT_MONTHLY_SPEND: MonthlySpendPoint[] = [
  { month: "Jul", amountNgn: 14500, dots: 4 },
  { month: "Aug", amountNgn: 17000, dots: 5 },
  { month: "Sep", amountNgn: 16500, dots: 5 },
  { month: "Oct", amountNgn: 21000, dots: 7 },
  { month: "Nov", amountNgn: 19000, dots: 6 },
  { month: "Dec", amountNgn: 23500, dots: 9, highlight: true },
];

const DEFAULT_HEALTH: SlotHealthStats = {
  activeSlots: 3,
  verifiedPct: 100,
  expiringSoonPct: 33,
  replacementCoveredPct: 100,
};

const DEFAULT_LEASE_OPTIONS: LeaseOption[] = [
  {
    id: "1m",
    title: "1-Month Slot",
    price: "₦6,500",
    term: "/ month",
    note: "Official invite or PIN profile · Paystack or USDT/USDC",
    cta: "Lease 1M",
  },
  {
    id: "3m",
    title: "3-Month Bundle",
    price: "₦17,500",
    term: "/ 3 months",
    note: "Steady pricing across renewals + fast replacement SLA",
    cta: "Lease 3M",
  },
  {
    id: "6m",
    title: "6-Month Pass",
    price: "₦32,000",
    term: "/ 6 months",
    note: "Longer lease window with fewer renewal check-ins",
    cta: "Lease 6M",
  },
];

const NAV_ITEMS: { id: DashboardNavId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "slots", label: "Your slots" },
  { id: "invites", label: "Invites & PINs" },
  { id: "renewals", label: "Renewals" },
  { id: "payments", label: "Payments" },
  { id: "replacements", label: "Replacements" },
];

export function SubleaseDashboard({
  userName = "Member",
  stats,
  monthlySpend = DEFAULT_MONTHLY_SPEND,
  health = DEFAULT_HEALTH,
  leaseOptions = DEFAULT_LEASE_OPTIONS,
  slots = DEFAULT_SLOTS,
  onStartLease,
  onRenewSlot,
  onRequestSwap,
}: SubleaseDashboardProps) {
  // Collapsible sidebar state (collapses cleanly to icon rail on desktop, drawer toggle on mobile)
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Active nav & search state
  const [activeNav, setActiveNav] = useState<DashboardNavId>("overview");
  const [query, setQuery] = useState("");
  const [activeMonth, setActiveMonth] = useState<string | null>(null);

  // Invite/PIN reveal & copy state
  const [revealedMap, setRevealedMap] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Backend dev: replace these computed stats with real values from your database/API
  const computedStats: DashboardStat[] = stats ?? [
    {
      id: "active-slots",
      label: "Active slots",
      value: String(slots.length),
      accent: "ink",
      helper: "Verified seats",
    },
    {
      id: "password-sharing",
      label: "Password sharing",
      value: "0%",
      accent: "brand",
      helper: "Invites & PINs only",
    },
    {
      id: "replacement-sla",
      label: "Replacement SLA",
      value: "Fast swap",
      accent: "ink",
      helper: "Protected coverage",
    },
  ];

  const filteredSlots = useMemo(() => {
    const q = query.trim().toLowerCase();
    return slots.filter((slot) => {
      if (activeNav === "renewals" && slot.status === "Replaced") return false;
      if (!q) return true;
      return (
        slot.service.toLowerCase().includes(q) ||
        slot.accessType.toLowerCase().includes(q) ||
        slot.status.toLowerCase().includes(q)
      );
    });
  }, [slots, activeNav, query]);

  const ringAngle = Math.min(
    360,
    Math.max(24, Math.round((health.verifiedPct / 100) * 360)),
  );

  function toggleSecret(id: string) {
    setRevealedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  async function copySecret(slot: LeasedSlotItem) {
    if (!slot.accessSecret) return;
    try {
      await navigator.clipboard.writeText(slot.accessSecret);
      setCopiedId(slot.id);
      setFeedback(`Copied access details for ${slot.service}.`);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setFeedback(`${slot.service}: ${slot.accessSecret}`);
    }
  }

  async function handleLease(option: LeaseOption) {
    // Backend dev: open Paystack or USDT/USDC checkout for the selected term
    if (onStartLease) {
      await onStartLease(option);
      return;
    }
    setFeedback(`${option.title} (${option.price}) ready for checkout.`);
  }

  async function handleRenew(slot: LeasedSlotItem) {
    // Backend dev: trigger renewal flow for this slot
    if (onRenewSlot) {
      await onRenewSlot(slot);
      return;
    }
    setFeedback(`Renewal ready for ${slot.service}.`);
  }

  async function handleSwap(slot: LeasedSlotItem) {
    // Backend dev: submit replacement/swap request for this slot
    if (onRequestSwap) {
      await onRequestSwap(slot);
      return;
    }
    setFeedback(`Swap request noted for ${slot.service}.`);
  }

  return (
    <div className="min-h-dvh bg-[#f3f7f4] text-[#122118]">
      <div
        className={cn(
          "mx-auto grid min-h-dvh max-w-6xl transition-[grid-template-columns] duration-200",
          collapsed
            ? "lg:grid-cols-[76px_minmax(0,1fr)]"
            : "lg:grid-cols-[232px_minmax(0,1fr)]",
        )}
      >
        {/* Collapsible Sidebar with Soft Active Marker */}
        <aside
          aria-label="Dashboard sidebar"
          className={cn(
            "flex flex-col justify-between border-b border-[#cfe0d5] bg-[#f8fbf9] px-3.5 py-5 lg:border-b-0 lg:border-r",
            mobileOpen ? "block" : "hidden lg:flex",
          )}
        >
          <div>
            <div className="flex items-center justify-between gap-2 px-1.5">
              <Link
                href="/"
                className="inline-flex min-w-0 items-center gap-2 rounded-lg focus-visible:outline-offset-2"
              >
                {collapsed ? (
                  <span className="flex size-8 items-center justify-center rounded-lg bg-[#15803d] text-xs font-semibold text-white">
                    SL
                  </span>
                ) : (
                  <Wordmark
                    markClassName="text-[#15803d]"
                    textClassName="text-[#122118]"
                  />
                )}
              </Link>

              <button
                type="button"
                onClick={() => setCollapsed((prev) => !prev)}
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                className="hidden size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#cfe0d5] bg-white text-[#526359] transition-colors hover:border-[#15803d] hover:text-[#07140d] lg:inline-flex"
              >
                <HugeiconsIcon
                  icon={SidebarLeft01Icon}
                  size={15}
                  strokeWidth={1.8}
                />
              </button>
            </div>

            <nav aria-label="Dashboard sections" className="mt-7 space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveNav(item.id);
                      setMobileOpen(false);
                    }}
                    title={collapsed ? item.label : undefined}
                    className={cn(
                      "group relative flex w-full cursor-pointer items-center rounded-xl px-3 py-2 text-left text-[12.5px] font-medium transition-colors",
                      collapsed ? "justify-center px-0" : "gap-2.5",
                      isActive
                        ? "bg-[#dcfce7]/85 text-[#14532d]"
                        : "text-[#526359] hover:bg-white hover:text-[#07140d]",
                    )}
                  >
                    {/* Soft active page indicator */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-4 w-1 shrink-0 rounded-full transition-colors",
                        isActive
                          ? "bg-[#15803d]"
                          : "bg-transparent group-hover:bg-[#cfe0d5]",
                      )}
                    />
                    {collapsed ? (
                      <span className="text-[11px] font-semibold uppercase">
                        {item.label.slice(0, 2)}
                      </span>
                    ) : (
                      <span className="truncate">{item.label}</span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="mt-8 border-t border-[#e6efe9] pt-4 text-[11.5px] text-[#526359]">
            {!collapsed && <p className="truncate px-2">{userName}</p>}
            <Link
              href="/login"
              className={cn(
                "mt-1.5 flex items-center rounded-xl px-2 py-1.5 font-medium text-[#15803d] hover:bg-white",
                collapsed && "justify-center px-0",
              )}
            >
              {collapsed ? "IN" : "Account & sign in"}
            </Link>
          </div>
        </aside>

        {/* Main Editorial Workspace */}
        <main className="min-w-0 px-6 py-8 sm:px-10 lg:px-12">
          {/* Top Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#cfe0d5] pb-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle menu"
                className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-[#cfe0d5] bg-white text-[#122118] hover:border-[#15803d] lg:hidden"
              >
                <HugeiconsIcon
                  icon={SidebarLeft01Icon}
                  size={15}
                  strokeWidth={1.8}
                />
              </button>

              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#15803d]">
                  SubLease Console
                </p>
                <h1 className="mt-1 text-[28px] font-medium tracking-[-0.03em] text-[#07140d]">
                  Your leased slots
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-[#788a80]">
                  <HugeiconsIcon
                    icon={Search01Icon}
                    size={14}
                    strokeWidth={1.8}
                  />
                </span>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter slots..."
                  className="h-10 w-48 rounded-full border border-[#cfe0d5] bg-white pl-9 pr-4 text-[12.5px] text-[#122118] placeholder:text-[#788a80] focus:border-[#15803d] focus:outline-none sm:w-56"
                />
              </div>

              <Link
                href="/"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-[#cfe0d5] bg-white px-4 text-[12.5px] font-medium text-[#122118] transition-colors hover:border-[#15803d] hover:bg-[#f3f7f4]"
              >
                <span>Browse plans</span>
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={14}
                  strokeWidth={1.8}
                />
              </Link>
            </div>
          </div>

          {feedback && (
            <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-[#cfe0d5] bg-white px-4 py-3 text-[12.5px] text-[#14532d]">
              <span>{feedback}</span>
              <button
                type="button"
                onClick={() => setFeedback(null)}
                className="cursor-pointer font-medium text-[#15803d] hover:underline"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Top 3 Stat Cards (Matching your exact editorial 3-card row) */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {computedStats.map((stat) => (
              <div
                key={stat.id}
                className="rounded-2xl border border-[#cfe0d5] bg-white p-5"
              >
                <p className="text-[12px] text-[#526359]">{stat.label}</p>
                <p
                  className={cn(
                    "mt-1 text-[26px] font-semibold tracking-[-0.03em]",
                    stat.accent === "brand"
                      ? "text-[#15803d]"
                      : "text-[#07140d]",
                  )}
                >
                  {stat.value}
                </p>
                {stat.helper && (
                  <p className="mt-1 text-[11.5px] text-[#788a80]">
                    {stat.helper}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Active Slots List (Matching your exact list row cadence + interactive reveal/renew/swap) */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-[#cfe0d5] bg-white">
            <div className="divide-y divide-[#e6efe9]">
              {filteredSlots.map((slot) => {
                const revealed = Boolean(revealedMap[slot.id]);
                const copied = copiedId === slot.id;

                return (
                  <div key={slot.id} className="px-5 py-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <BrandLogo
                          domain={slot.domain}
                          name={slot.service}
                          size={32}
                        />
                        <div>
                          <p className="text-[14px] font-medium text-[#07140d]">
                            {slot.service}
                          </p>
                          <p className="text-[12px] text-[#526359]">
                            {slot.accessType}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 sm:gap-5 text-[12.5px]">
                        <span className="text-[#526359]">
                          Renews {slot.renewalDate}
                        </span>

                        <span className="rounded-full bg-[#dcfce7] px-3 py-1 text-[11.5px] font-medium text-[#14532d]">
                          {slot.status}
                        </span>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => toggleSecret(slot.id)}
                            className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border border-[#cfe0d5] bg-[#f3f7f4] px-3 text-[11.5px] font-medium text-[#122118] transition-colors hover:border-[#15803d]"
                          >
                            <HugeiconsIcon
                              icon={EyeIcon}
                              size={13}
                              strokeWidth={1.8}
                            />
                            <span>{revealed ? "Hide" : "Invite / PIN"}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleRenew(slot)}
                            className="inline-flex h-8 cursor-pointer items-center rounded-full border border-[#cfe0d5] bg-white px-3 text-[11.5px] font-medium text-[#14532d] transition-colors hover:border-[#15803d] hover:bg-[#f3f7f4]"
                          >
                            Renew
                          </button>

                          <button
                            type="button"
                            onClick={() => handleSwap(slot)}
                            className="inline-flex h-8 cursor-pointer items-center rounded-full border border-[#cfe0d5] bg-white px-3 text-[11.5px] font-medium text-[#526359] transition-colors hover:border-[#15803d] hover:text-[#122118]"
                          >
                            Swap
                          </button>
                        </div>
                      </div>
                    </div>

                    {revealed && slot.accessSecret && (
                      <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-[#cfe0d5] bg-[#f3f7f4] px-3.5 py-2.5">
                        <code className="truncate font-mono text-[12px] text-[#14532d]">
                          {slot.accessSecret}
                        </code>
                        <button
                          type="button"
                          onClick={() => copySecret(slot)}
                          className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-[#15803d] px-3 py-1 text-[11.5px] font-medium text-white hover:bg-[#14532d]"
                        >
                          <HugeiconsIcon
                            icon={copied ? Tick02Icon : Copy01Icon}
                            size={12}
                            strokeWidth={1.8}
                          />
                          <span>{copied ? "Copied" : "Copy"}</span>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}

              {filteredSlots.length === 0 && (
                <div className="px-5 py-8 text-center text-[13px] text-[#526359]">
                  No slots found for &ldquo;{query}&rdquo;.
                </div>
              )}
            </div>
          </div>

          {/* Chart & Health Row */}
          <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            {/* Lease Spend Chart Card */}
            <div className="rounded-2xl border border-[#cfe0d5] bg-white p-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-[15px] font-medium text-[#07140d]">
                    Lease cadence & spend
                  </h2>
                  <p className="text-[12px] text-[#526359]">
                    Hover a month to inspect slot spend
                  </p>
                </div>
                <span className="rounded-full bg-[#f3f7f4] px-3 py-1 text-[11.5px] text-[#526359]">
                  2026
                </span>
              </div>

              <div className="mt-6 flex h-44 items-end justify-between gap-2 border-b border-[#e6efe9] pb-3 pt-6">
                {monthlySpend.map((point) => {
                  const selected =
                    activeMonth === point.month ||
                    (!activeMonth && point.highlight);
                  return (
                    <div
                      key={point.month}
                      onMouseEnter={() => setActiveMonth(point.month)}
                      onMouseLeave={() => setActiveMonth(null)}
                      className="flex flex-1 cursor-pointer flex-col items-center justify-end gap-1.5"
                    >
                      {selected && (
                        <span className="mb-1 rounded-full bg-[#dcfce7] px-2 py-0.5 text-[11px] font-medium text-[#14532d]">
                          ₦{point.amountNgn.toLocaleString()}
                        </span>
                      )}
                      <div className="flex flex-col-reverse gap-1">
                        {Array.from({ length: point.dots }).map((_, idx) => (
                          <span
                            key={idx}
                            className={cn(
                              "block size-2 rounded-full transition-colors",
                              selected ? "bg-[#15803d]" : "bg-[#cfe0d5]",
                            )}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-2.5 flex justify-between text-[11.5px] text-[#526359]">
                {monthlySpend.map((point) => (
                  <span
                    key={point.month}
                    className={cn(
                      activeMonth === point.month &&
                        "font-medium text-[#15803d]",
                    )}
                  >
                    {point.month}
                  </span>
                ))}
              </div>
            </div>

            {/* Slot Health Ring Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#cfe0d5] bg-white p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-[15px] font-medium text-[#07140d]">
                  Slot health
                </h2>
                <span className="rounded-full bg-[#dcfce7] px-2.5 py-0.5 text-[11px] font-medium text-[#14532d]">
                  Healthy
                </span>
              </div>

              <div className="my-4 flex items-center justify-center">
                <div
                  style={{
                    background: `conic-gradient(#15803d ${ringAngle}deg, #e6efe9 ${ringAngle}deg 360deg)`,
                  }}
                  className="flex size-32 items-center justify-center rounded-full p-[6px]"
                >
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-white text-center">
                    <span className="text-[22px] font-semibold tracking-tight text-[#07140d]">
                      {health.activeSlots}
                    </span>
                    <span className="text-[11px] text-[#526359]">
                      Active slots
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-[11.5px]">
                <div className="rounded-xl bg-[#f3f7f4] p-2">
                  <span className="block text-[#526359]">Verified</span>
                  <span className="mt-0.5 block font-semibold text-[#14532d]">
                    {health.verifiedPct}%
                  </span>
                </div>
                <div className="rounded-xl bg-[#f3f7f4] p-2">
                  <span className="block text-[#526359]">Soon</span>
                  <span className="mt-0.5 block font-semibold text-[#122118]">
                    {health.expiringSoonPct}%
                  </span>
                </div>
                <div className="rounded-xl bg-[#f3f7f4] p-2">
                  <span className="block text-[#526359]">Swap SLA</span>
                  <span className="mt-0.5 block font-semibold text-[#15803d]">
                    {health.replacementCoveredPct}%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Lease Term Cards */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {leaseOptions.map((option) => (
              <div
                key={option.id}
                className="flex flex-col justify-between rounded-2xl border border-[#cfe0d5] bg-white p-5"
              >
                <div>
                  <p className="text-[12px] font-medium text-[#15803d]">
                    {option.title}
                  </p>
                  <div className="mt-1.5 flex items-baseline gap-1">
                    <span className="text-[24px] font-semibold tracking-tight text-[#07140d]">
                      {option.price}
                    </span>
                    <span className="text-[12px] text-[#526359]">
                      {option.term}
                    </span>
                  </div>
                  <p className="mt-2 text-[12px] leading-relaxed text-[#526359]">
                    {option.note}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleLease(option)}
                  className="mt-4 inline-flex h-9 w-full cursor-pointer items-center justify-center rounded-full border border-[#cfe0d5] bg-[#f3f7f4] px-4 text-[12px] font-medium text-[#122118] transition-colors hover:border-[#15803d] hover:bg-[#dcfce7] hover:text-[#14532d]"
                >
                  {option.cta}
                </button>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}