import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { SeverityBadge } from "@/components/SeverityBadge";
import { StatusSelect } from "@/components/StatusSelect";
import { INCIDENT_TYPE_LABELS, type Incident } from "@/lib/types";
import { isSupabaseConfigured } from "@/lib/supabase/config";

// Server Component. Reads the signed-in user's incidents. RLS guarantees only
// their own rows are ever returned, even though we don't filter by user_id here.
export default async function DashboardPage() {
  if (!isSupabaseConfigured()) {
    return (
      <div className="max-w-md">
        <h1 className="text-2xl font-bold">My reports</h1>
        <p className="mt-2 text-slate-600">
          Sign-in isn&apos;t available yet — the app needs its Supabase keys
          configured. See the README for setup.
        </p>
      </div>
    );
  }

  const supabase = createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <div className="max-w-md">
        <h1 className="text-2xl font-bold">My reports</h1>
        <p className="mt-2 text-slate-600">
          Please{" "}
          <Link href="/report" className="font-semibold text-brand underline">
            sign in
          </Link>{" "}
          to view your reports.
        </p>
      </div>
    );
  }

  const { data: incidents } = await supabase
    .from("incidents")
    .select("*")
    .order("created_at", { ascending: false });

  const list = (incidents ?? []) as Incident[];

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">My reports</h1>
        <Link
          href="/report"
          className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
        >
          New report
        </Link>
      </div>

      {list.length === 0 ? (
        <p className="mt-6 text-slate-600">
          You have no reports yet. When you report an incident it will appear
          here so you can track its status.
        </p>
      ) : (
        <ul className="mt-6 space-y-3">
          {list.map((inc) => (
            <li
              key={inc.id}
              className="rounded-xl border border-slate-200 bg-white p-4"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-semibold">
                  {INCIDENT_TYPE_LABELS[inc.type]}
                </span>
                <SeverityBadge severity={inc.severity} />
                <StatusSelect incidentId={inc.id} status={inc.status} />
                <span className="ml-auto text-xs text-slate-400">
                  {new Date(inc.created_at).toLocaleString()}
                </span>
              </div>
              <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                {inc.description}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
