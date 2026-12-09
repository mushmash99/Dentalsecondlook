import { hasAdminSession } from "@/lib/auth";
import { readOrderFile } from "@/lib/files";
import { orderOwnsFile } from "@/lib/orders";

const keyPattern = /^orders\/[0-9a-f-]{36}\/[A-Za-z0-9._-]+$/;

export async function GET(request: Request) {
  if (!(await hasAdminSession())) {
    return Response.json({ error: "Sign in required." }, { status: 401 });
  }

  const key = new URL(request.url).searchParams.get("key") ?? "";
  if (!keyPattern.test(key) || !(await orderOwnsFile(key))) {
    return Response.json({ error: "That file was not found." }, { status: 404 });
  }

  try {
    const object = await readOrderFile(key);
    if (!object) return Response.json({ error: "That file was not found." }, { status: 404 });
    const filename = key.split("/").pop() || "file";
    return new Response(object.body, {
      headers: {
        "Content-Type": object.httpMetadata?.contentType || "application/octet-stream",
        "Content-Disposition": `attachment; filename="${filename.replaceAll('"', "")}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "The file could not be downloaded." }, { status: 500 });
  }
}
