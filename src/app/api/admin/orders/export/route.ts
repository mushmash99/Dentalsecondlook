import { hasAdminSession } from "@/lib/auth";
import { storeConfigured } from "@/lib/db";
import { listOrders, ordersToCsv } from "@/lib/orders";

export async function GET() {
  if (!(await hasAdminSession())) {
    return Response.json({ error: "Sign in required." }, { status: 401 });
  }
  if (!(await storeConfigured())) {
    return Response.json({ error: "No database is connected." }, { status: 503 });
  }

  try {
    const csv = ordersToCsv(await listOrders());
    return new Response(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="dental-second-look-orders.csv"',
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "The orders could not be exported." }, { status: 500 });
  }
}
