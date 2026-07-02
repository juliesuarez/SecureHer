// True only when both public Supabase vars are present. Used to degrade
// gracefully: the static features (landing, learn, checklist, resources,
// assessment) work even before Supabase is configured, instead of 500-ing.
export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}
