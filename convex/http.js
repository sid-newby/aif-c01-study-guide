import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { internal } from "./_generated/api";

const MAX_BYTES = 300_000;
const MAX_NAME = 40;
const HEADERS = { "Access-Control-Allow-Origin": "*", "Cache-Control": "no-store" };

const reply = (status, body) => Response.json(body, { status, headers: HEADERS });
const personId = request => new URL(request.url).searchParams.get("person") ?? "";

async function readObject(request) {
  const text = await request.text();
  if (new TextEncoder().encode(text).length > MAX_BYTES) return { failed: reply(413, { error: "too-large" }) };
  let body;
  try { body = JSON.parse(text); } catch {}
  if (!body || typeof body !== "object" || Array.isArray(body)) return { failed: reply(400, { error: "bad-request" }) };
  return { body };
}

const guarded = work => httpAction(async (ctx, request) => {
  try { return await work(ctx, request); }
  catch (err) { console.error(err); return reply(502, { error: "database-error" }); }
});

const http = httpRouter();

http.route({
  path: "/sync",
  method: "POST",
  handler: guarded(async (ctx, request) => {
    const { body, failed } = await readObject(request);
    if (failed) return failed;
    const name = typeof body.name === "string" ? body.name.normalize("NFKC").replace(/\s+/g, " ").trim() : "";
    if (!name || name.length > MAX_NAME) return reply(400, { error: "bad-name" });
    return reply(200, await ctx.runMutation(internal.progress.join, { name }));
  })
});

http.route({
  path: "/sync",
  method: "GET",
  handler: guarded(async (ctx, request) => {
    const saved = await ctx.runQuery(internal.progress.load, { id: personId(request) });
    if (!saved) return reply(410, { error: "unknown-person" });
    return reply(200, { state: saved.state ? JSON.parse(saved.state) : null });
  })
});

http.route({
  path: "/sync",
  method: "PUT",
  handler: guarded(async (ctx, request) => {
    const { body, failed } = await readObject(request);
    if (failed) return failed;
    const ok = await ctx.runMutation(internal.progress.save, { id: personId(request), state: JSON.stringify(body) });
    return ok ? reply(200, { ok: true }) : reply(410, { error: "unknown-person" });
  })
});

http.route({
  path: "/sync",
  method: "OPTIONS",
  handler: httpAction(async () => new Response(null, {
    status: 204,
    headers: { ...HEADERS, "Access-Control-Allow-Methods": "GET, POST, PUT", "Access-Control-Max-Age": "86400" }
  }))
});

export default http;
