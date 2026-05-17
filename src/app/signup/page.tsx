import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sign up",
  description: "Create a free ReviseGCSE account and start earning XP today.",
};

export default function SignupPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 flex items-center justify-center min-h-[60vh]">
      <AuthForm mode="signup" />
    </div>
  );
}
