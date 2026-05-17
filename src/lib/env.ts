const PLACEHOLDER_MARKERS = ["placeholder", "your-project", "your-anon-key"];

export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return false;
  const combined = `${url} ${key}`.toLowerCase();
  return !PLACEHOLDER_MARKERS.some((marker) => combined.includes(marker));
}

export function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!isSupabaseConfigured()) {
    throw new Error(
      "Supabase is not configured. Add your Project URL and anon key to .env.local in the project root, then restart the dev server."
    );
  }

  return { url: url!, key: key! };
}

export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}
