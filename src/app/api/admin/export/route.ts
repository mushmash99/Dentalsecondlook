import { hasAdminSession } from "@/lib/auth";
import { leadsToCsv, listLeads } from "@/lib/db";

export async function GET() {
  if (!(await hasAdminSession())) {
    return Response.json({ error: "Sign in required." }, { status: 401 });
  }

  const csv = leadsToCsv(listLeads());
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="fairplan-reservations.csv"',
      "Cache-Control": "no-store",
    },
  });
}
