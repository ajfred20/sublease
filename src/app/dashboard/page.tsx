import { Suspense } from "react";
import { connection } from "next/server";
import { LogoutButton } from "@/components/auth/logout-button";
import { requireUser } from "@/lib/auth";
import {
  DashboardWorkspace,
  type LeasedSlot,
} from "@/components/dashboard/DashboardWorkspace";

const ACTIVE_SLOTS: LeasedSlot[] = [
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

function DashboardFallback() {
  return (
    <main className="min-h-dvh w-full bg-[#f3f7f4] px-6 py-8 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-5xl animate-pulse space-y-4" aria-hidden="true">
        <div className="h-[72px] rounded-2xl border border-[#cfe0d5] bg-white" />
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="h-[96px] rounded-2xl border border-[#cfe0d5] bg-white" />
          <div className="h-[96px] rounded-2xl border border-[#cfe0d5] bg-white" />
          <div className="h-[96px] rounded-2xl border border-[#cfe0d5] bg-white" />
        </div>
        <div className="h-[220px] rounded-2xl border border-[#cfe0d5] bg-white" />
      </div>
    </main>
  );
}

async function DashboardContent() {
  await connection();

  const user = await requireUser();
  const displayName = user.fullName ?? user.email ?? "SubLease member";

  return (
    <DashboardWorkspace
      displayName={displayName}
      email={user.email}
      slots={ACTIVE_SLOTS}
      logoutAction={<LogoutButton />}
    />
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardFallback />}>
      <DashboardContent />
    </Suspense>
  );
}