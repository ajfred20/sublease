import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { LogoutButton } from "@/components/auth/logout-button";
import { requireUser } from "@/lib/auth";

const ACTIVE_SLOTS = [
  {
    id: "slot-spotify",
    service: "Spotify Duo / Family",
    domain: "spotify.com",
    accessType: "Family Invite Link",
    renewalDate: "Jan 18, 2027",
    status: "Active",
  },
  {
    id: "slot-youtube",
    service: "YouTube Premium",
    domain: "youtube.com",
    accessType: "Family Group Invite",
    renewalDate: "Jan 04, 2027",
    status: "Active",
  },
  {
    id: "slot-netflix",
    service: "Netflix 4K Slot",
    domain: "netflix.com",
    accessType: "PIN-Locked Profile",
    renewalDate: "Dec 22, 2026",
    status: "Active",
  },
];

function DashboardShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-dvh bg-[#f3f7f4] px-6 py-8 text-[#122118] sm:px-10 lg:px-14">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#cfe0d5] pb-6">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#15803d]">
              SubLease Console
            </p>
            <h1 className="mt-1 text-[28px] font-medium tracking-[-0.03em] text-[#07140d]">
              Your leased slots
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/"
              className="inline-flex h-10 items-center justify-center rounded-full border border-[#cfe0d5] bg-white px-4 text-[12.5px] font-medium text-[#122118] transition-colors hover:border-[#15803d] hover:bg-[#f3f7f4]"
            >
              Browse plans
            </Link>
            <LogoutButton />
          </div>
        </div>

        {children}
      </div>
    </main>
  );
}

async function DashboardContent() {
  // The dashboard is strictly request-time (session cookies + Supabase).
  await connection();

  const user = await requireUser();
  const displayName = user.fullName ?? user.email ?? "SubLease member";

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#cfe0d5] bg-white px-5 py-4">
        <div>
          <p className="text-[12px] text-[#526359]">Signed in as</p>
          <p className="mt-0.5 text-[14px] font-medium text-[#07140d]">
            {displayName}
          </p>
        </div>
        {user.email && user.fullName ? (
          <p className="text-[12px] text-[#526359]">{user.email}</p>
        ) : null}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#cfe0d5] bg-white p-5">
          <p className="text-[12px] text-[#526359]">Active slots</p>
          <p className="mt-1 text-[26px] font-semibold tracking-[-0.03em] text-[#07140d]">
            {ACTIVE_SLOTS.length}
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

      <div className="mt-8 overflow-hidden rounded-2xl border border-[#cfe0d5] bg-white">
        <div className="divide-y divide-[#e6efe9]">
          {ACTIVE_SLOTS.map((slot) => (
            <div
              key={slot.id}
              className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
            >
              <div className="flex items-center gap-3.5">
                <BrandLogo domain={slot.domain} name={slot.service} size={32} />
                <div>
                  <p className="text-[14px] font-medium text-[#07140d]">
                    {slot.service}
                  </p>
                  <p className="text-[12px] text-[#526359]">{slot.accessType}</p>
                </div>
              </div>

              <div className="flex items-center gap-6 text-[12.5px]">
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
    </>
  );
}

function DashboardFallback() {
  return (
    <div className="mt-6 animate-pulse space-y-4" aria-hidden="true">
      <div className="h-[68px] rounded-2xl border border-[#cfe0d5] bg-white" />
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="h-[92px] rounded-2xl border border-[#cfe0d5] bg-white" />
        <div className="h-[92px] rounded-2xl border border-[#cfe0d5] bg-white" />
        <div className="h-[92px] rounded-2xl border border-[#cfe0d5] bg-white" />
      </div>
      <div className="h-[180px] rounded-2xl border border-[#cfe0d5] bg-white" />
    </div>
  );
}

export default function DashboardPage() {
  return (
    <DashboardShell>
      <Suspense fallback={<DashboardFallback />}>
        <DashboardContent />
      </Suspense>
    </DashboardShell>
  );
}
