const cors = {
 "Access-Control-Allow-Origin": "*",
 "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS",
 "Access-Control-Allow-Headers": "Content-Type, X-Admin-Password"
};
const json = (data,status=200)=>new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json; charset=utf-8",...cors}});
const html = (path)=>new Response("Not found",{status:404});
export default {
 async fetch(request, env) {
  const url=new URL(request.url), p=url.pathname, method=request.method;
  if(method==="OPTIONS") return new Response(null,{headers:cors});
  if(p==="/api/health") {
   try { await env.DB.prepare("SELECT 1").first(); return json({ok:true,database:"connected"}); }
   catch(e){ return json({ok:false,error:"Database is not ready"},503); }
  }
  if(!env.DB) return json({error:"Database binding DB missing"},503);
  if(p==="/api/news" && method==="GET") {
   const {results}=await env.DB.prepare("SELECT id,title,category,summary,image_url,source_url,created_at FROM news WHERE status='published' ORDER BY created_at DESC LIMIT 50").all();
   return json(results);
  }
  if(p==="/api/epapers" && method==="GET") {
   const {results}=await env.DB.prepare("SELECT id,title,edition_date,url FROM epapers ORDER BY created_at DESC LIMIT 30").all();
   return json(results);
  }
  if(p.startsWith("/api/admin/")) {
   if(!env.ADMIN_PASSWORD || request.headers.get("X-Admin-Password")!==env.ADMIN_PASSWORD) return json({error:"अनधिकृत प्रवेश"},401);
   if(p==="/api/admin/news" && method==="GET") {
    const {results}=await env.DB.prepare("SELECT * FROM news ORDER BY created_at DESC LIMIT 200").all(); return json(results);
   }
   if(p==="/api/admin/news" && method==="POST") {
    const d=await request.json(); if(!d.title?.trim()) return json({error:"शीर्षक जरूरी है"},400);
    const r=await env.DB.prepare("INSERT INTO news(title,category,summary,body,image_url,source_url,status) VALUES(?,?,?,?,?,?,?)").bind(d.title.trim(),d.category||"सीतापुर",d.summary||"",d.body||"",d.image_url||"",d.source_url||"",d.status||"published").run();
    return json({ok:true,id:r.meta.last_row_id},201);
   }
   const match=p.match(/^\/api\/admin\/news\/(\d+)$/);
   if(match && method==="PUT") {
    const d=await request.json(); await env.DB.prepare("UPDATE news SET title=?,category=?,summary=?,body=?,image_url=?,source_url=?,status=?,updated_at=datetime('now') WHERE id=?").bind(d.title,d.category||"सीतापुर",d.summary||"",d.body||"",d.image_url||"",d.source_url||"",d.status||"published",Number(match[1])).run(); return json({ok:true});
   }
   if(match && method==="DELETE") { await env.DB.prepare("DELETE FROM news WHERE id=?").bind(Number(match[1])).run(); return json({ok:true}); }
   if(p==="/api/admin/epapers" && method==="POST") {
    const d=await request.json(); if(!d.title?.trim()||!/^https:\/\//i.test(d.url||"")) return json({error:"शीर्षक और HTTPS PDF लिंक जरूरी है"},400);
    const r=await env.DB.prepare("INSERT INTO epapers(title,edition_date,url) VALUES(?,?,?)").bind(d.title,d.edition_date||"",d.url).run(); return json({ok:true,id:r.meta.last_row_id},201);
   }
   const ep=p.match(/^\/api\/admin\/epapers\/(\d+)$/);
   if(ep && method==="DELETE"){await env.DB.prepare("DELETE FROM epapers WHERE id=?").bind(Number(ep[1])).run();return json({ok:true});}
  }
  if (p === "/admin") { const assetUrl = new URL(request.url); assetUrl.pathname = "/admin.html"; return env.ASSETS.fetch(new Request(assetUrl, request)); }
  if (env.ASSETS) return env.ASSETS.fetch(request);
  return json({error:"Not found"},404);
 }
};