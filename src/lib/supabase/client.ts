"use client";

import { createBrowserClient } from "@supabase/ssr";

// Browser Supabase client. Uses the public anon key — safe to ship to the
// browser because Row-Level Security decides what each user can actually read.
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
