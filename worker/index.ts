import handler from "vinext/server/app-router-entry";
const worker = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/api/analyze" && request.method === "POST") {
      if (!env.N8N_WEBHOOK_URL) return Response.json({ message: "n8n webhook is not configured." }, { status: 503 });
      try {
        const upstream = await fetch(env.N8N_WEBHOOK_URL, { method: "POST", body: await request.formData(), headers: { Accept: "application/json" } });
        const body = await upstream.arrayBuffer();
        return new Response(body, { status: upstream.status, headers: { "Content-Type": upstream.headers.get("Content-Type") || "application/json", "Cache-Control": "no-store" } });
      } catch { return Response.json({ message: "Could not reach the analysis workflow." }, { status: 502 }); }
    }
    return handler.fetch(request, env, ctx);
  },
};
export default worker;
