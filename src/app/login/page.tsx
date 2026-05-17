import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";
import { AuthStatusBanner } from "@/components/auth/auth-status-banner";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to your ReviseGCSE account to track progress and earn XP.",
};

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 flex flex-col items-center justify-center min-h-[60vh]">
      <AuthStatusBanner />
      <AuthForm mode="login" />
    </div>
  );
}
