"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  SidebarLeft01Icon,
  Search01Icon,
  EyeIcon,
  Copy01Icon,
  Tick02Icon,
  Home01Icon,
  Layers01Icon,
  Key01Icon,
  Calendar01Icon,
  CreditCardIcon,
  RefreshIcon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn } from "@/lib/cn";

export type DashboardSectionId =
  | "overview"
  | "slots"
  | "invites"
  | "renewals"
  | "plans"
  | "payments"
  | "replacements";

export interface LeasedSlot {
  id: string;
  service: string;
  domain: string;
  accessType: string;
  renewalDate: string;
  status: "Active" | "Expiring" | "Replaced";
  /** Backend dev: pass invite URL or masked PIN from your DB/API */
  accessSecret?: string;
}

export interface MonthlyLeaseMetric {
  month: string;
  amountNgn: number;
  dots: number;
  highlight?: boolean;
}

export interface SlotHealthMetric {
  activeSlots: number;
  verifiedPct: number;
  expiringSoonPct: number;
  replacementCoveredPct: number;
}

export interface LeaseTermCard {
  id: string;
  title: string;
  price: string;
  cadence: string;
  summary: string;
  cta: string;
}

export interface CatalogPlanItem {
  id: string;
  service: string;
  domain: string;
  tier: string;
  accessType: string;
  monthlyPrice: string;
  perks: string;
}

export interface DashboardWorkspaceProps {
  displayName: string;
  email?: string | null;
  slots: LeasedSlot[];
  monthlySpend?: MonthlyLeaseMetric[];
  health?: SlotHealthMetric;
  leaseTerms?: LeaseTermCard[];
  planCatalog?: CatalogPlanItem[];
  /** Backend dev: pass <LogoutButton /> here */
  logoutAction?: ReactNode;
  /** Backend dev: hook up to profile update API/server action */
  onSaveUserSettings?: (settings: {
    displayName: string;
    renewalReminders: boolean;
  }) => void | Promise<void>;
  /** Backend dev: hook up to Paystack / USDT-USDC checkout */
  onStartLease?: (
    termOrPlan: LeaseTermCard | CatalogPlanItem,
  ) => void | Promise<void>;
  /** Backend dev: hook up to slot renewal endpoint */
  onRenewSlot?: (slot: LeasedSlot) => void | Promise<void>;
  /** Backend dev: hook up to fast replacement/swap endpoint */
  onRequestSwap?: (slot: LeasedSlot) => void | Promise<void>;
}

const DEFAULT_MONTHLY_SPEND: MonthlyLeaseMetric[] = [
  { month: "Jul", amountNgn: 14500, dots: 4 },
  { month: "Aug", amountNgn: 17000, dots: 5 },
  { month: "Sep", amountNgn: 16500, dots: 5 },
  { month: "Oct", amountNgn: 21000, dots: 7 },
  { month: "Nov", amountNgn: 19000, dots: 6 },
  { month: "Dec", amountNgn: 23500, dots: 9, highlight: true },
];

const DEFAULT_LEASE_TERMS: LeaseTermCard[] = [
  {
    id: "1m",
    title: "1-Month Slot",
    price: "₦6,500",
    cadence: "/ month",
    summary: "Official invite or PIN profile via Paystack or USDT/USDC.",
    cta: "Lease 1M",
  },
  {
    id: "3m",
    title: "3-Month Bundle",
    price: "₦17,500",
    cadence: "/ 3 months",
    summary: "Predictable multi-month seat lease with fast replacement SLA.",
    cta: "Lease 3M",
  },
  {
    id: "6m",
    title: "6-Month Pass",
    price: "₦32,000",
    cadence: "/ 6 months",
    summary: "Longer lease window with fewer renewal interruptions.",
    cta: "Lease 6M",
  },
];

const DEFAULT_PLAN_CATALOG: CatalogPlanItem[] = [
  {
    id: "plan-spotify",
    service: "Spotify Duo / Family",
    domain: "spotify.com",
    tier: "Individual Seat",
    accessType: "Family Invite Link",
    monthlyPrice: "₦3,200 / mo",
    perks: "Own personal Spotify account · Zero password sharing",
  },
  {
    id: "plan-youtube",
    service: "YouTube Premium",
    domain: "youtube.com",
    tier: "Family Seat",
    accessType: "Family Group Invite",
    monthlyPrice: "₦3,500 / mo",
    perks: "Ad-free video & YouTube Music on your own Google account",
  },
  {
    id: "plan-netflix",
    service: "Netflix 4K Slot",
    domain: "netflix.com",
    tier: "Ultra HD Profile",
    accessType: "PIN-Locked Profile",
    monthlyPrice: "₦4,800 / mo",
    perks: "Dedicated PIN-locked profile · 4K HDR playback",
  },
  {
    id: "plan-canva",
    service: "Canva Pro Team Seat",
    domain: "canva.com",
    tier: "Team Seat",
    accessType: "Team Workspace Invite",
    monthlyPrice: "₦2,900 / mo",
    perks: "Brand kit, background remover & export presets",
  },
];

const NAV_ITEMS: {
  id: DashboardSectionId;
  label: string;
  heading: string;
  icon: typeof Home01Icon;
}[] = [
  {
    id: "overview",
    label: "Overview",
    heading: "Your leased slots",
    icon: Home01Icon,
  },
  {
    id: "slots",
    label: "Your slots",
    heading: "Active slot inventory",
    icon: Layers01Icon,
  },
  {
    id: "invites",
    label: "Invites & PINs",
    heading: "Invite links & slot PINs",
    icon: Key01Icon,
  },
  {
    id: "renewals",
    label: "Renewals",
    heading: "Upcoming lease renewals",
    icon: Calendar01Icon,
  },
  {
    id: "plans",
    label: "Plans",
    heading: "Available subscription plans",
    icon: ArrowRight01Icon,
  },
  {
    id: "payments",
    label: "Payments",
    heading: "Lease terms & billing",
    icon: CreditCardIcon,
  },
  {
    id: "replacements",
    label: "Replacements",
    heading: "Fast swap & replacement SLA",
    icon: RefreshIcon,
  },
];

export function DashboardWorkspace({
  displayName,
  email,
  slots,
  monthlySpend = DEFAULT_MONTHLY_SPEND,
  health,
  leaseTerms = DEFAULT_LEASE_TERMS,
  planCatalog = DEFAULT_PLAN_CATALOG,
  logoutAction,
  onSaveUserSettings,
  onStartLease,
  onRenewSlot,
  onRequestSwap,
}: DashboardWorkspaceProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<DashboardSectionId>("overview");
  const [query, setQuery] = useState("");
  const [hoveredMonth, setHoveredMonth] = useState<string | null>(null);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // User profile & settings dialog state
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [currentName, setCurrentName] = useState(displayName);
  const [draftName, setDraftName] = useState(displayName);
  const [renewalReminders, setRenewalReminders] = useState(true);
  const [savingSettings, setSavingSettings] = useState(false);

  useEffect(() => {
    setCurrentName(displayName);
    setDraftName(displayName);
  }, [displayName]);

  useEffect(() => {
    if (!profileDialogOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setProfileDialogOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [profileDialogOpen]);

  const computedHealth: SlotHealthMetric = health ?? {
    activeSlots: slots.length,
    verifiedPct: slots.length > 0 ? 100 : 0,
    expiringSoonPct: slots.length > 0 ? 33 : 0,
    replacementCoveredPct: 100,
  };

  const activeNavMeta =
    NAV_ITEMS.find((item) => item.id === activeNav) ?? NAV_ITEMS[0];

  const filteredSlots = useMemo(() => {
    const q = query.trim().toLowerCase();
    return slots.filter((slot) => {
      if (!q) return true;
      return (
        slot.service.toLowerCase().includes(q) ||
        slot.accessType.toLowerCase().includes(q) ||
        slot.status.toLowerCase().includes(q)
      );
    });
  }, [slots, query]);

  const filteredPlans = useMemo(() => {
    const q = query.trim().toLowerCase();
    return planCatalog.filter((plan) => {
      if (!q) return true;
      return (
        plan.service.toLowerCase().includes(q) ||
        plan.tier.toLowerCase().includes(q) ||
        plan.accessType.toLowerCase().includes(q)
      );
    });
  }, [planCatalog, query]);

  const gaugeDegrees = Math.min(
    360,
    Math.max(24, Math.round((computedHealth.verifiedPct / 100) * 360)),
  );

  function openProfileDialog() {
    setDraftName(currentName);
    setMobileOpen(false);
    setProfileDialogOpen(true);
  }

  async function handleSettingsSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = draftName.trim() || currentName;
    setSavingSettings(true);
    try {
      if (onSaveUserSettings) {
        await onSaveUserSettings({
          displayName: cleaned,
          renewalReminders,
        });
      }
      setCurrentName(cleaned);
      setProfileDialogOpen(false);
      setNotice("Account settings updated.");
    } finally {
      setSavingSettings(false);
    }
  }

  function selectSection(section: DashboardSectionId) {
    setActiveNav(section);
    setMobileOpen(false);
  }

  function toggleSecret(id: string) {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  async function handleCopy(slot: LeasedSlot) {
    if (!slot.accessSecret) return;
    try {
      await navigator.clipboard.writeText(slot.accessSecret);
      setCopiedId(slot.id);
      setNotice(`Copied ${slot.service} access details.`);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setNotice(`${slot.service}: ${slot.accessSecret}`);
    }
  }

  async function handleLease(item: LeaseTermCard | CatalogPlanItem) {
    if (onStartLease) {
      await onStartLease(item);
      return;
    }
    const label = "title" in item ? `${item.title} (${item.price})` : `${item.service} (${item.monthlyPrice})`;
    setNotice(`${label} selected for lease.`);
  }

  async function handleRenew(slot: LeasedSlot) {
    if (onRenewSlot) {
      await onRenewSlot(slot);
      return;
    }
    setNotice(`Renewal flow ready for ${slot.service}.`);
  }

  async function handleSwap(slot: LeasedSlot) {
    if (onRequestSwap) {
      await onRequestSwap(slot);
      return;
    }
    setNotice(`Replacement request ready for ${slot.service}.`);
  }

  function renderSidebarContent(isMobileDrawer: boolean) {
    const isCompact = !isMobileDrawer && collapsed;

    return (
      <>
        <div>
          <div
            className={cn(
              "flex items-center",
              isCompact ? "justify-center" : "justify-between gap-2 px-1",
            )}
          >
            {!isCompact && (
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-offset-2"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#15803d] text-xs font-semibold text-white">
                  SL
                </span>
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-[13px] font-semibold tracking-[-0.02em] text-[#07140d]">
                    SubLease
                  </p>
                  <p className="truncate text-[11px] text-[#526359]">Console</p>
                </div>
              </Link>
            )}

            {isMobileDrawer ? (
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close sidebar"
                className="inline-flex h-8 cursor-pointer items-center justify-center rounded-lg border border-[#cfe0d5] bg-white px-2.5 text-[11.5px] font-medium text-[#526359] hover:border-[#15803d] hover:text-[#07140d]"
              >
                Close
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setCollapsed((prev) => !prev)}
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#cfe0d5] bg-white text-[#526359] transition-colors hover:border-[#15803d] hover:text-[#07140d]"
              >
                <HugeiconsIcon
                  icon={SidebarLeft01Icon}
                  size={15}
                  strokeWidth={1.8}
                />
              </button>
            )}
          </div>

          <nav aria-label="Dashboard sections" className="mt-7 space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectSection(item.id)}
                  title={isCompact ? item.label : undefined}
                  className={cn(
                    "group relative flex w-full cursor-pointer items-center rounded-xl py-2.5 text-left text-[12.5px] font-medium transition-all duration-150",
                    isCompact ? "justify-center px-0" : "gap-2.5 px-3",
                    isActive
                      ? "bg-[#dcfce7]/90 text-[#14532d] shadow-[inset_0_0_0_1px_rgba(21,128,61,0.14)]"
                      : "text-[#526359] hover:bg-white hover:text-[#07140d]",
                  )}
                >
                  {!isCompact && (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-4 w-1 shrink-0 rounded-full transition-colors",
                        isActive
                          ? "bg-[#15803d]"
                          : "bg-transparent group-hover:bg-[#cfe0d5]",
                      )}
                    />
                  )}
                  <HugeiconsIcon
                    icon={item.icon}
                    size={16}
                    strokeWidth={1.8}
                    className={cn(
                      "shrink-0 transition-colors",
                      isActive
                        ? "text-[#15803d]"
                        : "text-[#526359] group-hover:text-[#07140d]",
                    )}
                  />
                  {!isCompact && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Clickable User Profile Trigger -> Opens Settings & Logout Dialog */}
        <div className="mt-8 border-t border-[#e6efe9] pt-4 text-[11.5px] text-[#526359]">
          <button
            type="button"
            onClick={openProfileDialog}
            aria-haspopup="dialog"
            aria-expanded={profileDialogOpen}
            title="Account settings & sign out"
            className={cn(
              "flex w-full cursor-pointer items-center rounded-xl border border-transparent text-left transition-colors hover:border-[#cfe0d5] hover:bg-white",
              isCompact ? "justify-center p-1.5" : "gap-2.5 px-2.5 py-2",
            )}
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#dcfce7] text-[11px] font-semibold text-[#14532d]">
              {currentName.slice(0, 2).toUpperCase()}
            </span>
            {!isCompact && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-[12px] font-medium text-[#122118]">
                  {currentName}
                </p>
                {email && (
                  <p className="truncate text-[11px] text-[#526359]">{email}</p>
                )}
              </div>
            )}
          </button>
        </div>
      </>
    );
  }

  return (
    <div className="min-h-dvh w-full bg-[#f3f7f4] text-[#122118]">
      {/* Mobile Blurred Backdrop + Slide-Out Drawer */}
      <div
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
        className={cn(
          "fixed inset-0 z-40 bg-[#07140d]/15 backdrop-blur-xs transition-opacity duration-200 lg:hidden",
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
        )}
      />

      <aside
        aria-label="Mobile navigation drawer"
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[244px] flex-col justify-between border-r border-[#cfe0d5] bg-[#f8fbf9]/95 px-3.5 py-5 shadow-lg backdrop-blur-md transition-transform duration-200 ease-out lg:hidden",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {renderSidebarContent(true)}
      </aside>

      {/* Desktop Fixed Left Sidebar */}
      <aside
        aria-label="Dashboard sidebar"
        className={cn(
          "z-30 hidden flex-col justify-between border-r border-[#cfe0d5] bg-[#f8fbf9] py-5 transition-[width] duration-200 lg:fixed lg:inset-y-0 lg:left-0 lg:flex",
          collapsed ? "w-[68px] px-2" : "w-[232px] px-3.5",
        )}
      >
        {renderSidebarContent(false)}
      </aside>

      {/* Account Settings & Sign Out Dialog */}
      {profileDialogOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07140d]/25 p-4 backdrop-blur-xs"
          onClick={() => setProfileDialogOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="account-dialog-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-[#cfe0d5] bg-white p-6 shadow-xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#e6efe9] pb-4">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#15803d]">
                  Account & Session
                </p>
                <h2
                  id="account-dialog-title"
                  className="mt-1 text-[18px] font-medium tracking-[-0.02em] text-[#07140d]"
                >
                  User settings
                </h2>
                {email && (
                  <p className="mt-0.5 text-[12px] text-[#526359]">{email}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setProfileDialogOpen(false)}
                className="inline-flex h-8 cursor-pointer items-center justify-center rounded-full border border-[#cfe0d5] bg-[#f3f7f4] px-3 text-[11.5px] font-medium text-[#526359] hover:border-[#15803d] hover:text-[#07140d]"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleSettingsSubmit} className="mt-4 space-y-4">
              <div>
                <label
                  htmlFor="display-name-input"
                  className="block text-[12px] font-medium text-[#122118]"
                >
                  Display name
                </label>
                <input
                  id="display-name-input"
                  type="text"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-xl border border-[#cfe0d5] bg-[#f8fbf9] px-3.5 text-[13px] text-[#07140d] focus:border-[#15803d] focus:bg-white focus:outline-none"
                />
              </div>

              <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#e6efe9] bg-[#f8fbf9] px-3.5 py-3">
                <div>
                  <p className="text-[12.5px] font-medium text-[#122118]">
                    Renewal reminders
                  </p>
                  <p className="text-[11.5px] text-[#526359]">
                    Notify before leased slots renew or expire
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={renewalReminders}
                  onChange={(e) => setRenewalReminders(e.target.checked)}
                  className="size-4 accent-[#15803d]"
                />
              </label>

              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="submit"
                  disabled={savingSettings}
                  className="inline-flex h-9 cursor-pointer items-center justify-center rounded-full bg-[#15803d] px-4 text-[12px] font-medium text-white transition-colors hover:bg-[#14532d] disabled:opacity-60"
                >
                  {savingSettings ? "Saving..." : "Save settings"}
                </button>

                <div className="shrink-0">{logoutAction}</div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Main Content Pane */}
      <main
        className={cn(
          "min-w-0 px-6 py-8 transition-[padding-left] duration-200 sm:px-10 lg:px-14",
          collapsed ? "lg:pl-[112px]" : "lg:pl-[276px]",
        )}
      >
        <div className="mx-auto max-w-5xl">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#cfe0d5] pb-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label="Open navigation menu"
                className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-[#cfe0d5] bg-white text-[#122118] transition-colors hover:border-[#15803d] lg:hidden"
              >
                <HugeiconsIcon
                  icon={SidebarLeft01Icon}
                  size={15}
                  strokeWidth={1.8}
                />
              </button>

              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#15803d]">
                  SubLease Console · {activeNavMeta.label}
                </p>
                <h1 className="mt-1 text-[28px] font-medium tracking-[-0.03em] text-[#07140d]">
                  {activeNavMeta.heading}
                </h1>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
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
                  className="h-10 w-40 rounded-full border border-[#cfe0d5] bg-white pl-9 pr-3.5 text-[12.5px] text-[#122118] placeholder:text-[#788a80] focus:border-[#15803d] focus:outline-none sm:w-48"
                />
              </div>

              <Link
                href="/"
                className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#cfe0d5] bg-white px-4 text-[12.5px] font-medium text-[#122118] transition-colors hover:border-[#15803d] hover:bg-[#f3f7f4]"
              >
                <HugeiconsIcon
                  icon={ArrowLeft01Icon}
                  size={14}
                  strokeWidth={1.8}
                />
                <span>Back home</span>
              </Link>
            </div>
          </div>

          {notice && (
            <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl border border-[#cfe0d5] bg-white px-4 py-3 text-[12.5px] text-[#14532d]">
              <span>{notice}</span>
              <button
                type="button"
                onClick={() => setNotice(null)}
                className="cursor-pointer font-medium text-[#15803d] hover:underline"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Top 3 Stat Cards */}
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#cfe0d5] bg-white p-5">
              <p className="text-[12px] text-[#526359]">Active slots</p>
              <p className="mt-1 text-[26px] font-semibold tracking-[-0.03em] text-[#07140d]">
                {slots.length}
              </p>
            </div>
            <div className="rounded-2xl border border-[#cfe0d5] bg-white p-5">
              <p className="text-[12px] text-[#526359]">Password sharing</p>
              <p className="mt-1 text-[26px] font-semibold tracking-[-0.03em] text-[#15803d]">
                0%
              </p>
            </div>
            <div className="rounded-2xl border border-[#cfe0d5] bg-white p-5">
              <p className="text-[12px] text-[#526359]">Replacement SLA</p>
              <p className="mt-1 text-[26px] font-semibold tracking-[-0.03em] text-[#07140d]">
                Fast swap
              </p>
            </div>
          </div>

          {/* SECTION 1: OVERVIEW */}
          {activeNav === "overview" && (
            <>
              <div className="mt-8 overflow-hidden rounded-2xl border border-[#cfe0d5] bg-white">
                <div className="divide-y divide-[#e6efe9]">
                  {filteredSlots.map((slot) => (
                    <div
                      key={slot.id}
                      className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
                    >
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
                      <div className="flex items-center gap-5 text-[12.5px]">
                        <span className="text-[#526359]">
                          Renews {slot.renewalDate}
                        </span>
                        <span className="rounded-full bg-[#dcfce7] px-3 py-1 text-[11.5px] font-medium text-[#14532d]">
                          {slot.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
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
                        hoveredMonth === point.month ||
                        (!hoveredMonth && point.highlight);
                      return (
                        <div
                          key={point.month}
                          onMouseEnter={() => setHoveredMonth(point.month)}
                          onMouseLeave={() => setHoveredMonth(null)}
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
                          hoveredMonth === point.month &&
                            "font-medium text-[#15803d]",
                        )}
                      >
                        {point.month}
                      </span>
                    ))}
                  </div>
                </div>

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
                        background: `conic-gradient(#15803d ${gaugeDegrees}deg, #e6efe9 ${gaugeDegrees}deg 360deg)`,
                      }}
                      className="flex size-32 items-center justify-center rounded-full p-[6px]"
                    >
                      <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-white text-center">
                        <span className="text-[22px] font-semibold tracking-tight text-[#07140d]">
                          {computedHealth.activeSlots}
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
                        {computedHealth.verifiedPct}%
                      </span>
                    </div>
                    <div className="rounded-xl bg-[#f3f7f4] p-2">
                      <span className="block text-[#526359]">Soon</span>
                      <span className="mt-0.5 block font-semibold text-[#122118]">
                        {computedHealth.expiringSoonPct}%
                      </span>
                    </div>
                    <div className="rounded-xl bg-[#f3f7f4] p-2">
                      <span className="block text-[#526359]">Swap SLA</span>
                      <span className="mt-0.5 block font-semibold text-[#15803d]">
                        {computedHealth.replacementCoveredPct}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* SECTION 2: YOUR SLOTS */}
          {activeNav === "slots" && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-[#cfe0d5] bg-white">
              <div className="divide-y divide-[#e6efe9]">
                {filteredSlots.map((slot) => (
                  <div
                    key={slot.id}
                    className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
                  >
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
                          {slot.accessType} · Renews {slot.renewalDate}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#dcfce7] px-3 py-1 text-[11.5px] font-medium text-[#14532d]">
                        {slot.status}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRenew(slot)}
                        className="inline-flex h-8 cursor-pointer items-center rounded-full border border-[#cfe0d5] bg-[#f3f7f4] px-3 text-[11.5px] font-medium text-[#14532d] hover:border-[#15803d]"
                      >
                        Renew
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSwap(slot)}
                        className="inline-flex h-8 cursor-pointer items-center rounded-full border border-[#cfe0d5] bg-white px-3 text-[11.5px] font-medium text-[#526359] hover:border-[#15803d] hover:text-[#122118]"
                      >
                        Swap
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 3: INVITES & PINs */}
          {activeNav === "invites" && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-[#cfe0d5] bg-white">
              <div className="divide-y divide-[#e6efe9]">
                {filteredSlots.map((slot) => {
                  const revealed = Boolean(revealedIds[slot.id]);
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

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleSecret(slot.id)}
                            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-[#cfe0d5] bg-[#f3f7f4] px-3 text-[11.5px] font-medium text-[#122118] hover:border-[#15803d]"
                          >
                            <HugeiconsIcon
                              icon={EyeIcon}
                              size={13}
                              strokeWidth={1.8}
                            />
                            <span>{revealed ? "Hide" : "Reveal"}</span>
                          </button>
                          {slot.accessSecret && (
                            <button
                              type="button"
                              onClick={() => handleCopy(slot)}
                              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full bg-[#15803d] px-3 text-[11.5px] font-medium text-white hover:bg-[#14532d]"
                            >
                              <HugeiconsIcon
                                icon={copied ? Tick02Icon : Copy01Icon}
                                size={12}
                                strokeWidth={1.8}
                              />
                              <span>{copied ? "Copied" : "Copy"}</span>
                            </button>
                          )}
                        </div>
                      </div>

                      {revealed && slot.accessSecret && (
                        <div className="mt-3 rounded-xl border border-[#cfe0d5] bg-[#f3f7f4] px-3.5 py-2.5">
                          <code className="font-mono text-[12px] text-[#14532d]">
                            {slot.accessSecret}
                          </code>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* SECTION 4: RENEWALS */}
          {activeNav === "renewals" && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-[#cfe0d5] bg-white">
              <div className="divide-y divide-[#e6efe9]">
                {filteredSlots.map((slot) => (
                  <div
                    key={slot.id}
                    className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
                  >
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
                          Next renewal: {slot.renewalDate}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRenew(slot)}
                      className="inline-flex h-9 cursor-pointer items-center rounded-full bg-[#15803d] px-4 text-[12px] font-medium text-white hover:bg-[#14532d]"
                    >
                      Renew slot
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 5: PLANS CATALOG */}
          {activeNav === "plans" && (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {filteredPlans.map((plan) => (
                <div
                  key={plan.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#cfe0d5] bg-white p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <BrandLogo
                          domain={plan.domain}
                          name={plan.service}
                          size={30}
                        />
                        <div>
                          <h2 className="text-[14px] font-medium text-[#07140d]">
                            {plan.service}
                          </h2>
                          <p className="text-[11.5px] text-[#526359]">
                            {plan.tier} · {plan.accessType}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full bg-[#dcfce7] px-3 py-1 text-[11.5px] font-medium text-[#14532d]">
                        {plan.monthlyPrice}
                      </span>
                    </div>
                    <p className="mt-3 text-[12px] text-[#526359]">
                      {plan.perks}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleLease(plan)}
                    className="mt-4 inline-flex h-9 w-full cursor-pointer items-center justify-center rounded-full border border-[#cfe0d5] bg-[#f3f7f4] px-4 text-[12px] font-medium text-[#122118] transition-colors hover:border-[#15803d] hover:bg-[#dcfce7] hover:text-[#14532d]"
                  >
                    Lease this slot
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* SECTION 6: PAYMENTS */}
          {activeNav === "payments" && (
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {leaseTerms.map((term) => (
                <div
                  key={term.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#cfe0d5] bg-white p-5"
                >
                  <div>
                    <p className="text-[12px] font-medium text-[#15803d]">
                      {term.title}
                    </p>
                    <div className="mt-1.5 flex items-baseline gap-1">
                      <span className="text-[24px] font-semibold tracking-tight text-[#07140d]">
                        {term.price}
                      </span>
                      <span className="text-[12px] text-[#526359]">
                        {term.cadence}
                      </span>
                    </div>
                    <p className="mt-2 text-[12px] leading-relaxed text-[#526359]">
                      {term.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleLease(term)}
                    className="mt-4 inline-flex h-9 w-full cursor-pointer items-center justify-center rounded-full border border-[#cfe0d5] bg-[#f3f7f4] px-4 text-[12px] font-medium text-[#122118] transition-colors hover:border-[#15803d] hover:bg-[#dcfce7] hover:text-[#14532d]"
                  >
                    {term.cta}
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* SECTION 7: REPLACEMENTS */}
          {activeNav === "replacements" && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-[#cfe0d5] bg-white">
              <div className="divide-y divide-[#e6efe9]">
                {filteredSlots.map((slot) => (
                  <div
                    key={slot.id}
                    className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
                  >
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
                          Covered by fast replacement SLA · {slot.accessType}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSwap(slot)}
                      className="inline-flex h-9 cursor-pointer items-center rounded-full border border-[#cfe0d5] bg-[#f3f7f4] px-4 text-[12px] font-medium text-[#14532d] hover:border-[#15803d]"
                    >
                      Request swap
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}