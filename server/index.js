export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/analyze" && request.method === "POST") {
      if (!env.N8N_WEBHOOK_URL) return Response.json({ message: "n8n webhook is not configured." }, { status: 503 });
      try {
        const upstream = await fetch(env.N8N_WEBHOOK_URL, { method: "POST", body: await request.formData(), headers: { Accept: "application/json" } });
        const body = await upstream.arrayBuffer();
        return new Response(body, { status: upstream.status, headers: { "Content-Type": upstream.headers.get("Content-Type") || "application/json", "Cache-Control": "no-store" } });
      } catch {
        return Response.json({ message: "Could not reach the analysis workflow." }, { status: 502 });
      }
    }
    const response = await env.ASSETS.fetch(request);
    if (response.status !== 404 || request.method !== "GET") return response;
    return env.ASSETS.fetch(new Request(new URL("/index.html", request.url), request));
  }
};
