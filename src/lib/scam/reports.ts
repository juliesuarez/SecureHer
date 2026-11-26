import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

// Anonymous scam reports. We store ONLY the type of scam and the date — never
// the message, the sender, or who reported it. This powers the
// "scams reported in Uganda this week" counter.

export async function scamReportsThisWeek(): Promise<number | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const { data, error } = await createClient().rpc("scam_reports_this_week");
    if (error) return null;
    return typeof data === "number" ? data : Number(data ?? 0);
  } catch {
    return null;
  }
}

export async function saveScamReport(category: string): Promise<boolean> {
  if (!isSupabaseConfigured()) return false;
  const { error } = await createClient().from("scam_reports").insert({ category });
  if (error) console.error("Save scam report failed:", error.message);
  return !error;
}
