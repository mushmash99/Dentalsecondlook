import { hasAdminSession } from "@/lib/auth";
import { leadsToCsv, listLeads, storeConfigured } from "@/lib/db";

export async function GET() {
  if (!(await hasAdminSession())) {
    return Response.json({ error: "Sign in required." }, { status: 401 });
  }
  if (!(await storeConfigured())) {
    return Response.json(
      { error: "No database is connected. Bind the D1 database and apply its migrations, then try the download again." },
      { status: 503 },
    );
  }

  try {
    const csv = leadsToCsv(await listLeads());
    return new Response(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="dental-second-look-reservations.csv"',
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "The reservations could not be exported." }, { status: 500 });
  }
}
