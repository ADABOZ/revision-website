import { getSiteUrl } from "@/lib/env";

/** Redirect URL for email confirmation and OAuth — must be allowlisted in Supabase. */
export function getAuthCallbackUrl(): string {
  if (typeof window !== "undefined") {
    return `${window.location.origin}/auth/callback`;
  }
  return `${getSiteUrl()}/auth/callback`;
}

export function formatAuthError(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("invalid login credentials")) {
    return "Incorrect email or password. Please try again.";
  }
  if (lower.includes("email not confirmed")) {
    return "Please confirm your email first (check your inbox), then log in.";
  }
  if (lower.includes("user already registered")) {
    return "An account with this email already exists. Try logging in instead.";
  }
  if (lower.includes("password")) {
    return "Password must be at least 6 characters.";
  }
  return message;
}
