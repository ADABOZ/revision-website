"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/env";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";

export function AuthNav({ mobile = false }: { mobile?: boolean }) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setLoading(false);
      return;
    }

    const supabase = createClient();

    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    setUser(null);
    router.push("/");
    router.refresh();
  }

  if (loading) {
    return mobile ? null : <div className="hidden sm:block w-20" />;
  }

  if (user) {
    return mobile ? (
      <div className="flex flex-col gap-2">
        <Link href="/dashboard">
          <Button variant="outline" className="w-full">
            Dashboard
          </Button>
        </Link>
        <Button variant="ghost" className="w-full" onClick={handleSignOut}>
          <LogOut className="h-4 w-4 mr-2" />
          Log out
        </Button>
      </div>
    ) : (
      <div className="hidden sm:flex items-center gap-2">
        <Link href="/dashboard">
          <Button variant="ghost" size="sm">
            Dashboard
          </Button>
        </Link>
        <Button variant="outline" size="sm" onClick={handleSignOut}>
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    );
  }

  return mobile ? (
    <div className="flex flex-col gap-2">
      <Link href="/login">
        <Button variant="outline" className="w-full">
          Log in
        </Button>
      </Link>
      <Link href="/signup">
        <Button className="w-full">Get started</Button>
      </Link>
    </div>
  ) : (
    <>
      <Link href="/login" className="hidden sm:block">
        <Button variant="ghost" size="sm">
          Log in
        </Button>
      </Link>
      <Link href="/signup" className="hidden sm:block">
        <Button size="sm">Get started</Button>
      </Link>
    </>
  );
}
