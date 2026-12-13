const CORS = {
  "Access-Control-Allow-Origin": "https://sitapuradda.siddhartha7789.workers.dev",
  "Access-Control-Allow-Methods": "GET,POST,DELETE,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type,X-Admin-Password",
  "Access-Control-Max-Age": "86400"
};
const json = (data, status=200) => new Response(JSON.stringify(data), {status, headers:{...CORS,"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"}});
const fail = (message,status=400) => json({error:message},status);
function authorized(request, env) {
  const expected = env.ADMIN_PASSWORD;
  const supplied = request.headers.get("X-Admin-Password") || "";
  if (!expected || supplied.length !== expected.length) return false;
  let diff = 0;
  for (let i=0;i<expected.length;i++) diff |= expected.charCodeAt(i) ^ supplied.charCodeAt(i);
  return diff === 0;
}
export default {
 async fetch(request, env) {
  const url = new URL(request.url);
  if (request.method === "OPTIONS") return new Response(null,{status:204,headers:CORS});
  if (url.pathname === "/api/health" && request.method === "GET") return json({ok:true,service:"Sitapur ADDA API"});
  if (url.pathname === "/api/news" && request.method === "GET") {
    try {
      const admin = authorized(request,env);
      const result = admin
        ? await env.DB.prepare("SELECT id,title,category,summary,body,status,created_at FROM sitapur_news ORDER BY created_at DESC LIMIT 100").all()
        : await env.DB.prepare("SELECT id,title,category,summary,body,created_at FROM sitapur_news WHERE status='published' ORDER BY created_at DESC LIMIT 100").all();
      return json(result.results || []);
    } catch(e) { return fail("डेटाबेस तैयार नहीं है। Cloudflare D1 में schema.sql चलाएँ।",500); }
  }
  if (url.pathname === "/api/admin/news" && request.method === "POST") {
    if (!authorized(request,env)) return fail("पासवर्ड गलत है।",401);
    try {
      const data = await request.json();
      const title = String(data.title||"").trim();
      const category = String(data.category||"सीतापुर").trim().slice(0,60);
      const summary = String(data.summary||"").trim().slice(0,700);
      const body = String(data.body||"").trim().slice(0,20000);
      if (title.length < 4 || title.length > 200) return fail("हेडिंग 4 से 200 अक्षरों के बीच रखें।");
      const result = await env.DB.prepare("INSERT INTO sitapur_news (title,category,summary,body,status) VALUES (?,?,?,?,'published')").bind(title,category,summary,body).run();
      return json({ok:true,id:result.meta?.last_row_id||null},201);
    } catch(e) { return fail("खबर सेव नहीं हुई। D1 schema जाँचें।",500); }
  }
  if (url.pathname.startsWith("/api/admin/news/") && request.method === "DELETE") {
    if (!authorized(request,env)) return fail("पासवर्ड गलत है।",401);
    const id = Number(url.pathname.split("/").pop());
    if (!Number.isInteger(id) || id < 1) return fail("खबर ID गलत है।");
    try { await env.DB.prepare("DELETE FROM sitapur_news WHERE id=?").bind(id).run(); return json({ok:true}); }
    catch(e) { return fail("खबर हटाई नहीं जा सकी।",500); }
  }
  return fail("यह API मार्ग उपलब्ध नहीं है।",404);
 }
};