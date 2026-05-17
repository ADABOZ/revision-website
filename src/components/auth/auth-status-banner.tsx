"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function BannerInner() {
  const searchParams = useSearchParams();
  const error = searchParams.get("error");

  if (!error) return null;

  const messages: Record<string, string> = {
    auth: "Sign-in failed. Please try again or request a new confirmation email.",
    config: "Authentication is not configured. Check your .env.local file.",
  };

  return (
    <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-500 max-w-md mx-auto text-center">
      {messages[error] ?? "Something went wrong. Please try again."}
    </div>
  );
}

export function AuthStatusBanner() {
  return (
    <Suspense fallback={null}>
      <BannerInner />
    </Suspense>
  );
}
