export async function onRequestGet({ env }) {
  if (!env.DB) {
    return Response.json(
      { ok: false, error: "D1 binding DB is not configured." },
      { status: 503 }
    );
  }

  try {
    await env.DB.prepare("SELECT 1").first();
    return Response.json({ ok: true, service: "noor-nik-api", database: "connected" });
  } catch {
    return Response.json(
      { ok: false, error: "Database connection failed." },
      { status: 503 }
    );
  }
}
