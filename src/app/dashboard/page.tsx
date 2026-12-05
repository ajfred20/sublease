import { SubleaseDashboard } from "@/components/dashboard/SubleaseDashboard";

/**
 * Backend dev note:
 * In production, fetch the authenticated user's active slots, renewal dates,
 * spend history, and masked invite links / profile PINs on the server (or inside a
 * client wrapper) and pass them straight into `<SubleaseDashboard />`.
 */
export default function DashboardPage() {
  return <SubleaseDashboard />;
}