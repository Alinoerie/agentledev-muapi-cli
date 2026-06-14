import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    return NextResponse.json({ ok: false, error: "supabase env vars not set" }, { status: 503 });
  }
  try {
    const supabase = createClient(url, key);
    const { error } = await supabase.from("_health").select("*").limit(0);
    return NextResponse.json({
      ok: !error,
      project: "agentledev-muapi-cli",
      supabase: { url: url.replace(/\/\/.*@/, "//***@"), reachable: !error },
    });
  } catch (e) {
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500 });
  }
}
