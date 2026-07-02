import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { INCIDENT_STATUSES } from "@/lib/types";
import { isSupabaseConfigured } from "@/lib/supabase/config";

const patchSchema = z.object({ status: z.enum(INCIDENT_STATUSES) });

// PATCH /api/incidents/:id — update the status of one of YOUR incidents.
// RLS ensures the update only affects a row you own, even though we match by id.
export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Service not configured yet." },
      { status: 503 }
    );
  }
  const supabase = createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid status" }, { status: 422 });
  }

  const { data, error } = await supabase
    .from("incidents")
    .update({ status: parsed.data.status })
    .eq("id", params.id)
    .select()
    .single();

  if (error || !data) {
    return NextResponse.json(
      { error: "Could not update. It may not be your report." },
      { status: 404 }
    );
  }

  return NextResponse.json({ incident: data });
}
