// YYT aggregate website statistics. No raw IP, user-agent, referrer or query string is stored.
import crypto from "node:crypto";
const REPO = "yytorganisazyon/yytorganizasyon";
const PREFIX = "yyt:analytics:v1:";
const PATHS = new Set(["/","/hakkimizda.html","/nasil-calisiyoruz.html",...["sisme-parkurlar","interaktif-oyunlar","maskot-animasyon","robotlar-dev-kuklalar","sahne-gosterileri","atolyeler-ikramlar","ahsap-oyunlar","geleneksel-etkinlikler","eglenceli-yarismalar","teknik-ekipman","yoresel-gosteriler","etkinliklerimiz"].map(s=>"/hizmetler/"+s+".html")]);
const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const secret = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
const ready = !!(url && secret);
function dayOf(date){return new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Istanbul",year:"numeric",month:"2-digit",day:"2-digit"}).format(date)}
async function redis(command){
  const r=await fetch(url,{method:"POST",headers:{Authorization:"Bearer "+secret,"Content-Type":"application/json"},body:JSON.stringify(command),signal:AbortSignal.timeout(10000)});
  if(!r.ok)throw new Error("storage");
  const j=await r.json();if(j.error)throw new Error("storage");return j.result;
}
async function owner(req){
  const token=String(req.headers.authorization||"").match(/^Bearer ([A-Za-z0-9_.-]{10,300})$/)?.[1];
  if(!token)return false;
  const headers={Authorization:"Bearer "+token,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28","User-Agent":"YYT-Analytics"};
  try{
    const [repoResponse,userResponse]=await Promise.all([fetch("https://api.github.com/repos/"+REPO,{headers,signal:AbortSignal.timeout(8000)}),fetch("https://api.github.com/user",{headers,signal:AbortSignal.timeout(8000)})]);
    if(!repoResponse.ok||!userResponse.ok)return false;
    const [repo,user]=await Promise.all([repoResponse.json(),userResponse.json()]);
    return repo.full_name?.toLowerCase()===REPO && (repo.permissions?.admin===true || (repo.owner?.type==="User" && repo.owner?.login?.toLowerCase()===user.login?.toLowerCase()));
  }catch{return false}
}
const COLLECT = `
local hits=redis.call('INCR',KEYS[1])
if hits==1 then redis.call('EXPIRE',KEYS[1],70) end
if hits>120 then return 'limit' end
local now=tonumber(ARGV[1])
local requested=tonumber(ARGV[2])
local pagePath=ARGV[3]
local session=ARGV[4]
local day=ARGV[5]
local first=tonumber(redis.call('HGET',KEYS[4],'first') or '0')
local last=tonumber(redis.call('HGET',KEYS[4],'seconds') or '0')
if redis.call('SET',KEYS[2],'1','NX','EX',172800) then
  redis.call('HINCRBY',KEYS[5],'visitors',1)
  redis.call('HINCRBY',KEYS[6],'visitors',1)
end
if redis.call('SET',KEYS[3],'1','NX','EX',172800) then
  redis.call('HINCRBY',KEYS[5],'sessions',1)
  redis.call('HINCRBY',KEYS[6],'sessions',1)
end
if first==0 then
  first=now
  redis.call('HSET',KEYS[4],'first',now,'seconds',0,'path',pagePath)
  redis.call('HINCRBY',KEYS[5],'views',1)
  redis.call('HINCRBY',KEYS[6],'views',1)
  redis.call('HINCRBY',KEYS[7],pagePath,1)
  redis.call('HINCRBY',KEYS[8],pagePath,1)
elseif redis.call('HGET',KEYS[4],'path')~=pagePath then return 'invalid' end
local seconds=math.min(requested,math.max(0,now-first+5),14400)
local delta=math.max(0,seconds-last)
if delta>0 then
  redis.call('HSET',KEYS[4],'seconds',seconds)
  redis.call('HINCRBY',KEYS[5],'seconds',delta)
  redis.call('HINCRBY',KEYS[6],'seconds',delta)
end
redis.call('EXPIRE',KEYS[4],172800)
redis.call('EXPIRE',KEYS[6],34560000)
redis.call('EXPIRE',KEYS[8],34560000)
redis.call('SET',KEYS[9],day,'NX')
redis.call('ZADD',KEYS[10],now,session)
redis.call('ZREMRANGEBYSCORE',KEYS[10],'-inf',now-300)
redis.call('EXPIRE',KEYS[10],600)
return 'ok'
`;
function objectFrom(raw){if(!raw)return {};if(Array.isArray(raw)){const o={};for(let i=0;i<raw.length;i+=2)o[String(raw[i])]=Number(raw[i+1])||0;return o}return Object.fromEntries(Object.entries(raw).map(([k,v])=>[k,Number(v)||0]))}
async function summary(days){
  const today=dayOf(new Date()), now=Math.floor(Date.now()/1000);
  const dates=Array.from({length:days||1},(_,i)=>dayOf(new Date(Date.now()-i*86400000))).filter((d,i,a)=>a.indexOf(d)===i);
  const all=!days;
  const [start,active,totals,paths]=await Promise.all([
    redis(["GET",PREFIX+"start"]),redis(["ZCOUNT",PREFIX+"active",now-300,"+inf"]),
    Promise.all((all?[PREFIX+"total"]:dates.map(d=>PREFIX+"day:"+d)).map(k=>redis(["HGETALL",k]))),
    Promise.all((all?[PREFIX+"paths"]:dates.map(d=>PREFIX+"paths:"+d)).map(k=>redis(["HGETALL",k])))
  ]);
  const result={visitors:0,sessions:0,views:0,seconds:0},pages={};
  for(const raw of totals){const row=objectFrom(raw);for(const k of Object.keys(result))result[k]+=row[k]||0}
  for(const raw of paths){for(const [path,count] of Object.entries(objectFrom(raw)))if(PATHS.has(path))pages[path]=(pages[path]||0)+count}
  return {start:start||null,today,days:days||"all",...result,active:Number(active)||0,avgSeconds:result.sessions?Math.round(result.seconds/result.sessions):0,pages:Object.entries(pages).sort((a,b)=>b[1]-a[1]).map(([path,views])=>({path,views}))};
}
async function handler(req,res){
  res.setHeader("Cache-Control","no-store, private");
  res.setHeader("X-Content-Type-Options","nosniff");
  if(req.method==="GET"){
    if(!await owner(req))return res.status(401).json({error:"unauthorized"});
    if(!ready)return res.status(503).json({error:"not_configured"});
    const d=req.query?.days;const days=d==="all"?0:[1,7,30].includes(Number(d))?Number(d):7;
    try{return res.status(200).json(await summary(days))}catch{return res.status(503).json({error:"storage_unavailable"})}
  }
  if(req.method!=="POST"){res.setHeader("Allow","GET, POST");return res.status(405).end()}
  if(!ready)return res.status(503).json({error:"not_configured"});
  const host=String(req.headers.host||"");
  const origin=String(req.headers.origin||"");
  if(origin && origin!=="https://"+host)return res.status(403).end();
  if(req.headers["sec-fetch-site"]==="cross-site" || req.headers["dnt"]==="1" || req.headers["sec-gpc"]==="1")return res.status(204).end();
  if(/bot|crawler|spider|headless|preview/i.test(String(req.headers["user-agent"]||"")))return res.status(204).end();
  let body=req.body;
  try{if(typeof body==="string")body=JSON.parse(body)}catch{return res.status(400).end()}
  if(!body||typeof body!=="object")return res.status(400).end();
  const {visitor,session,page,path,seconds}=body;
  if(![visitor,session,page].every(v=>typeof v==="string"&&/^[a-f0-9]{32}$/.test(v))||!PATHS.has(path)||!Number.isInteger(seconds)||seconds<0||seconds>14400)return res.status(400).end();
  const now=Math.floor(Date.now()/1000),day=dayOf(new Date());
  const ip=String(req.headers["x-vercel-forwarded-for"]||req.headers["x-forwarded-for"]||"unknown").split(",")[0].trim();
  const rateHash=crypto.createHmac("sha256",secret).update(ip).digest("hex").slice(0,24);
  const keys=[PREFIX+"rate:"+rateHash+":"+Math.floor(now/60),PREFIX+"visitor:"+day+":"+visitor,PREFIX+"session:"+day+":"+session,PREFIX+"page:"+day+":"+page,PREFIX+"total",PREFIX+"day:"+day,PREFIX+"paths",PREFIX+"paths:"+day,PREFIX+"start",PREFIX+"active"];
  try{const result=await redis(["EVAL",COLLECT,keys.length,...keys,now,seconds,path,session,day]);return res.status(result==="limit"?429:result==="invalid"?400:204).end()}catch{return res.status(503).json({error:"storage_unavailable"})}
};

export default {
  async fetch(request){
    const u=new URL(request.url);
    const req={method:request.method,headers:Object.fromEntries(request.headers.entries()),query:Object.fromEntries(u.searchParams.entries())};
    if(!req.headers.host)req.headers.host=u.host;
    if(req.method==="POST"){
      if(Number(req.headers["content-length"]||0)>2048)return new Response(null,{status:413});
      try{const raw=await request.text();if(raw.length>2048)return new Response(null,{status:413});req.body=raw}catch{return new Response(null,{status:400})}
    }
    let code=200;const headers=new Headers();
    const res={
      setHeader(key,value){headers.set(key,String(value));return this},
      status(value){code=value;return this},
      json(value){headers.set("Content-Type","application/json; charset=utf-8");return new Response(JSON.stringify(value),{status:code,headers})},
      end(){return new Response(null,{status:code,headers})}
    };
    return await handler(req,res);
  }
};
