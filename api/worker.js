const ORIGIN = "https://sitapur-adda.siddhartha7789.workers.dev";
const headers = {"Access-Control-Allow-Origin":ORIGIN,"Access-Control-Allow-Methods":"GET,POST,PUT,DELETE,OPTIONS","Access-Control-Allow-Headers":"Content-Type,X-Admin-Password","Access-Control-Max-Age":"86400","Vary":"Origin"};
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{...headers,"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"}});
const error=(message,status=400)=>json({error:message},status);
function authorized(req,env){const a=req.headers.get("X-Admin-Password")||"",b=env.ADMIN_PASSWORD||"";if(!b||a.length!==b.length)return false;let d=0;for(let i=0;i<b.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0;}
function clean(v,max=20000){return String(v??"").trim().slice(0,max);}
export default {async fetch(req,env){
 const u=new URL(req.url),p=u.pathname,m=req.method;
 if(m==="OPTIONS")return new Response(null,{status:204,headers});
 try{
  if(p==="/api/health"&&m==="GET"){try{await env.DB.prepare("SELECT 1 AS ok").first();return json({ok:true,database:"connected",message:"Sitapur ADDA API Ready"});}catch(e){return json({ok:false,database:"unavailable",message:"API is running but D1 database is not connected."},503);}}
  if(p==="/api/news"&&m==="GET"){const r=await env.DB.prepare("SELECT id,title,category,summary,body,image_url,source_url,created_at FROM news WHERE status='published' ORDER BY created_at DESC LIMIT 100").all();return json(r.results||[]);}
  if(p==="/api/epapers"&&m==="GET"){const r=await env.DB.prepare("SELECT id,title,edition_date,object_key,file_name,created_at FROM epapers ORDER BY edition_date DESC LIMIT 50").all();return json((r.results||[]).map(x=>({...x,url:x.object_key})));}
  if(p.startsWith("/api/admin/")){
   if(!authorized(req,env))return error("पासवर्ड गलत है।",401);
   if(p==="/api/admin/news"&&m==="GET"){const r=await env.DB.prepare("SELECT * FROM news ORDER BY created_at DESC LIMIT 300").all();return json(r.results||[]);}
   if(p==="/api/admin/news"&&m==="POST"){
    const d=await req.json(),title=clean(d.title,200);
    if(title.length<4)return error("खबर की हेडिंग कम से कम 4 अक्षर की होनी चाहिए।");
    const r=await env.DB.prepare("INSERT INTO news(title,category,summary,body,image_url,source_url,status) VALUES(?,?,?,?,?,?,?)").bind(title,clean(d.category,60)||"सीतापुर",clean(d.summary,700),clean(d.body),clean(d.image_url,1500)||null,clean(d.source_url,1500)||null,d.status==="draft"?"draft":"published").run();
    return json({ok:true,id:r.meta?.last_row_id},201);
   }
   const newsId=p.match(/^\/api\/admin\/news\/(\d+)$/);
   if(newsId&&m==="PUT"){const d=await req.json(),title=clean(d.title,200);if(title.length<4)return error("हेडिंग कम से कम 4 अक्षर की होनी चाहिए।");await env.DB.prepare("UPDATE news SET title=?,category=?,summary=?,body=?,image_url=?,source_url=?,status=?,updated_at=datetime('now') WHERE id=?").bind(title,clean(d.category,60)||"सीतापुर",clean(d.summary,700),clean(d.body),clean(d.image_url,1500)||null,clean(d.source_url,1500)||null,d.status==="draft"?"draft":"published",Number(newsId[1])).run();return json({ok:true});}
   if(newsId&&m==="DELETE"){await env.DB.prepare("DELETE FROM news WHERE id=?").bind(Number(newsId[1])).run();return json({ok:true});}
   if(p==="/api/admin/epapers"&&m==="POST"){const d=await req.json(),title=clean(d.title,160),date=clean(d.edition_date,10),url=clean(d.url,1500);if(!title||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!/^https:\/\//i.test(url))return error("शीर्षक, सही तारीख और https PDF लिंक जरूरी है।");const r=await env.DB.prepare("INSERT INTO epapers(title,edition_date,object_key,file_name) VALUES(?,?,?,?)").bind(title,date,url,clean(url.split("/").pop(),200)||"paper.pdf").run();return json({ok:true,id:r.meta?.last_row_id},201);}
   const paperId=p.match(/^\/api\/admin\/epapers\/(\d+)$/);
   if(paperId&&m==="DELETE"){await env.DB.prepare("DELETE FROM epapers WHERE id=?").bind(Number(paperId[1])).run();return json({ok:true});}
  }
  return error("यह API मार्ग उपलब्ध नहीं है।",404);
 }catch(e){return error("डेटाबेस या सर्वर में समस्या है। D1 में schema.sql चलाएँ।",500);}
}};