import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "View your XP, streaks, and revision progress.",
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return children;
}
