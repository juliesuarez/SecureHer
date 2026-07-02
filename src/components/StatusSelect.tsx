"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { INCIDENT_STATUSES, type IncidentStatus } from "@/lib/types";

const LABELS: Record<IncidentStatus, string> = {
  new: "New",
  in_progress: "In progress",
  resolved: "Resolved",
};

// Lets the user move an incident through new → in progress → resolved.
export function StatusSelect({
  incidentId,
  status,
}: {
  incidentId: string;
  status: IncidentStatus;
}) {
  const router = useRouter();
  const [value, setValue] = useState<IncidentStatus>(status);
  const [saving, setSaving] = useState(false);

  async function onChange(next: IncidentStatus) {
    const prev = value;
    setValue(next);
    setSaving(true);
    const res = await fetch(`/api/incidents/${incidentId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    setSaving(false);
    if (!res.ok) {
      setValue(prev); // revert on failure
      return;
    }
    router.refresh(); // re-render the server component with fresh data
  }

  return (
    <label className="inline-flex items-center gap-1 text-xs">
      <span className="sr-only">Status</span>
      <select
        value={value}
        disabled={saving}
        onChange={(e) => onChange(e.target.value as IncidentStatus)}
        className="rounded-full border border-slate-300 bg-slate-50 px-2 py-0.5 font-medium text-slate-700 disabled:opacity-60"
      >
        {INCIDENT_STATUSES.map((s) => (
          <option key={s} value={s}>
            {LABELS[s]}
          </option>
        ))}
      </select>
    </label>
  );
}
