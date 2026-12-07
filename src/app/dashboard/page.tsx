"use client";

import {
  DashboardWorkspace,
  type DashboardWorkspaceProps,
} from "@/components/dashboard/DashboardWorkspace";

export function DashboardWorkspaceClient(props: DashboardWorkspaceProps) {
  async function handleSaveUserSettings(settings: {
    displayName: string;
    renewalReminders: boolean;
  }) {
    const res = await fetch("/api/user/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });

    const payload = await res.json().catch(() => ({}));

    if (!res.ok) {
      throw new Error(payload?.error || "Could not save settings.");
    }
  }

  return (
    <DashboardWorkspace
      {...props}
      onSaveUserSettings={handleSaveUserSettings}
    />
  );
}