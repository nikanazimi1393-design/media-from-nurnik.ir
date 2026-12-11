export async function onRequestGet({ env, request }) {
  if (!env.DB) {
    return Response.json({ error: "Database is not configured." }, { status: 503 });
  }

  const url = new URL(request.url);
  const category = url.searchParams.get("category");
  const limit = Math.min(Math.max(Number(url.searchParams.get("limit")) || 20, 1), 50);

  try {
    let query = `
      SELECT id, slug, title, summary, category, cover_image_url,
             source_url, published_at
      FROM articles
      WHERE status = 'published'
    `;
    const params = [];

    if (category) {
      query += " AND category = ?";
      params.push(category);
    }

    query += " ORDER BY published_at DESC LIMIT ?";
    params.push(limit);

    const result = await env.DB.prepare(query).bind(...params).all();
    return Response.json(
      { articles: result.results || [] },
      { headers: { "Cache-Control": "public, max-age=60" } }
    );
  } catch {
    return Response.json({ error: "Could not load articles." }, { status: 500 });
  }
}
