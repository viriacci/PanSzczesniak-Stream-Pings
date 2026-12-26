const FAVICON_B64 = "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";

interface Env {
  DB: D1Database;
  ADMIN_PASSWORD: string;
  PASSWORD_SHIROE: string;
  PASSWORD_VIVI: string;
  SESSION_SECRET: string;
  TWITCH_CLIENT_ID: string;
  TWITCH_CLIENT_SECRET: string;
  TWITCH_EVENTSUB_SECRET: string;
  YOUTUBE_WEBSUB_SECRET: string;
  PUBLIC_ORIGIN?: string;
}

type AccountId = "panszczesniak" | "shiroe" | "vivi";
type Account = { id: AccountId; label: string; channels: "all" | string[] };
const ACCOUNTS: Record<AccountId, { label: string; passwordEnv: "ADMIN_PASSWORD" | "PASSWORD_SHIROE" | "PASSWORD_VIVI"; channels: "all" | string[] }> = {
  panszczesniak: { label: "PanSzczesniak (admin)", passwordEnv: "ADMIN_PASSWORD", channels: "all" },
  shiroe: { label: "Shiroe_com", passwordEnv: "PASSWORD_SHIROE", channels: ["shiroe_com"] },
  vivi: { label: "ViviOnyx", passwordEnv: "PASSWORD_VIVI", channels: ["vivionyx"] }
};
function canAccess(account: Account, login: string) {
  return account.channels === "all" || account.channels.includes(login);
}

type Channel = {
  twitch_login: string; enabled: number; role_id: string; message_text: string;
  display_name: string; banner_key: string | null; webhook_url: string; color: number;
};

type YoutubeChannel = {
  account_key: string; channel_url: string; channel_id: string; channel_title: string;
  enabled: number; role_id: string; message_text: string; webhook_url: string; color: number;
  lease_expires: string | null;
};
function canAccessYoutube(account: Account, key: string) {
  return account.channels === "all" || account.id === key;
}

const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control":"no-store", "X-Content-Type-Options":"nosniff" }
});
const encoder = new TextEncoder();

async function sha256(value: string) {
  const bytes = await crypto.subtle.digest("SHA-256", encoder.encode(value));
  return [...new Uint8Array(bytes)].map(x => x.toString(16).padStart(2, "0")).join("");
}
function cookie(request: Request, name: string) {
  return request.headers.get("Cookie")?.split(";").map(x => x.trim()).find(x => x.startsWith(name + "="))?.slice(name.length + 1);
}
async function getAccount(request: Request, env: Env): Promise<Account | null> {
  const value = cookie(request, "stream_pings_session");
  if (!value) return null;
  const dot = value.indexOf(".");
  if (dot < 0) return null;
  const id = value.slice(0, dot) as AccountId;
  const hash = value.slice(dot + 1);
  const config = Object.hasOwn(ACCOUNTS, id) ? ACCOUNTS[id] : undefined;
  if (!config || !env.SESSION_SECRET || !env[config.passwordEnv] || !/^[a-f0-9]{64}$/.test(hash)) return null;
  const session = await env.DB.prepare("SELECT account_id, credential_tag FROM sessions WHERE token_hash=? AND expires_at>?").bind(await sha256(hash), Date.now()).first<{account_id:string;credential_tag:string}>();
  if (!session || session.account_id !== id || !same(session.credential_tag, await hmacHex(env.SESSION_SECRET, id + ":" + env[config.passwordEnv]))) return null;
  return { id, label: config.label, channels: config.channels };
}
function html(body: string, status = 200, headers: HeadersInit = {}) {
  return new Response(body, { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control":"no-store", "X-Content-Type-Options":"nosniff", "X-Frame-Options":"DENY", ...headers } });
}
function loginPage(error = "") {
  const options = Object.entries(ACCOUNTS).map(([id, a]) => `<option value="${id}">${a.label}</option>`).join("");
  return `<!doctype html><html lang="pl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="/favicon.png"><title>Stream Pings</title><style>${styles}</style><main class="login"><h1>Stream Pings</h1><p>Panel administracyjny</p>${error ? `<p class="error">${error}</p>` : ""}<form method="post" action="/login"><label>Konto<select name="login">${options}</select></label><label>Hasło<input required type="password" name="password" autofocus></label><button>Zaloguj się</button></form></main></html>`;
}

let tokenCache: { token:string; expires:number; client:string } | null = null;
async function twitchToken(env: Env) {
  if (tokenCache?.client === env.TWITCH_CLIENT_ID && tokenCache.expires > Date.now()) return tokenCache.token;
  const form = new URLSearchParams({ client_id: env.TWITCH_CLIENT_ID, client_secret: env.TWITCH_CLIENT_SECRET, grant_type: "client_credentials" });
  const response = await fetch("https://id.twitch.tv/oauth2/token", { method: "POST", body: form });
  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`Nie udało się pobrać tokenu Twitch (HTTP ${response.status}): ${detail.slice(0, 300)}`);
  }
  const data = await response.json() as {access_token:string;expires_in:number};
  tokenCache = {token:data.access_token, expires:Date.now()+Math.max(0,data.expires_in-60)*1000,client:env.TWITCH_CLIENT_ID};
  return data.access_token;
}
async function twitchStream(login: string, env: Env): Promise<{title:string;game_name:string;viewer_count:number;thumbnail_url:string;user_login:string;user_name:string}|null> {
  const token = await twitchToken(env);
  const response = await fetch("https://api.twitch.tv/helix/streams?user_login=" + encodeURIComponent(login), {
    headers: { "Client-Id": env.TWITCH_CLIENT_ID, Authorization: "Bearer " + token }
  });
  if (!response.ok) throw new Error("Twitch API zwróciło błąd.");
  const data = await response.json() as { data: Array<{title: string; game_name: string; viewer_count: number; thumbnail_url: string; user_login: string; user_name: string}> };
  return data.data[0] ?? null;
}
async function subscribeToTwitch(login: string, callback: string, env: Env) {
  const token = await twitchToken(env);
  const userResponse = await fetch("https://api.twitch.tv/helix/users?login=" + encodeURIComponent(login), { headers: { "Client-Id": env.TWITCH_CLIENT_ID, Authorization: "Bearer " + token } });
  if (!userResponse.ok) throw new Error("Twitch users API HTTP " + userResponse.status);
  const user = (await userResponse.json() as { data: Array<{ id: string }> }).data[0];
  if (!user) throw new Error(`Nie znaleziono kanału Twitch: ${login}`);
  const response = await fetch("https://api.twitch.tv/helix/eventsub/subscriptions", { method: "POST", headers: { "Client-Id": env.TWITCH_CLIENT_ID, Authorization: "Bearer " + token, "content-type": "application/json" }, body: JSON.stringify({ type: "stream.online", version: "1", condition: { broadcaster_user_id: user.id }, transport: { method: "webhook", callback, secret: env.TWITCH_EVENTSUB_SECRET } }) });
  if (response.status === 409) return;
  if (!response.ok) throw new Error(`Twitch nie utworzył subskrypcji dla ${login}.`);
}
async function reconcileTwitch(env:Env, origin:string) {
  const token=await twitchToken(env);
  const headers={"Client-Id":env.TWITCH_CLIENT_ID,Authorization:"Bearer "+token};
  const rows=(await env.DB.prepare("SELECT twitch_login FROM channels WHERE enabled=1 AND webhook_url<>''").all<{twitch_login:string}>()).results;
  const cb=origin+"/eventsub";
  for(const row of rows){
    try {
      const userResponse=await fetch("https://api.twitch.tv/helix/users?login="+encodeURIComponent(row.twitch_login),{headers,signal:AbortSignal.timeout(10000)});
      if(!userResponse.ok)throw new Error("Twitch user lookup HTTP "+userResponse.status);
      const user=(await userResponse.json() as {data:{id:string}[]}).data[0];
      if(!user)throw new Error("Unknown Twitch user");
      const subResponse=await fetch("https://api.twitch.tv/helix/eventsub/subscriptions?user_id="+encodeURIComponent(user.id),{headers,signal:AbortSignal.timeout(10000)});
      if(!subResponse.ok)throw new Error("Twitch subscription lookup HTTP "+subResponse.status);
      const subscriptions=(await subResponse.json() as {data:{id:string;type:string;status:string;transport:{callback?:string}}[]}).data;
      const ours=subscriptions.filter(x=>x.type==="stream.online"&&x.transport.callback===cb);
      if(ours.some(x=>x.status==="enabled"||x.status==="webhook_callback_verification_pending"))continue;
      for(const old of ours){
        const deleted=await fetch("https://api.twitch.tv/helix/eventsub/subscriptions?id="+encodeURIComponent(old.id),{method:"DELETE",headers,signal:AbortSignal.timeout(10000)});
        if(!deleted.ok && deleted.status!==404)throw new Error("Twitch subscription delete HTTP "+deleted.status);
      }
      await subscribeToTwitch(row.twitch_login,cb,env);
    }catch(e){console.error("Twitch reconciliation failed",row.twitch_login,e instanceof Error?e.message:"error");}
  }
}
async function hmacHex(secret: string, data: string) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const bytes = await crypto.subtle.sign("HMAC", key, encoder.encode(data));
  return [...new Uint8Array(bytes)].map(x => x.toString(16).padStart(2, "0")).join("");
}
function same(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0; for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
async function hmacSha1Hex(secret: string, data: ArrayBuffer) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-1" }, false, ["sign"]);
  const bytes = await crypto.subtle.sign("HMAC", key, data);
  return [...new Uint8Array(bytes)].map(x => x.toString(16).padStart(2, "0")).join("");
}
async function resolveYoutubeChannelId(input: string) {
  let target = input.trim();
  if (/^(www\.)?youtube\.com\//i.test(target)) target = "https://" + target;
  if (!/^https?:\/\//i.test(target)) target = "https://www.youtube.com/" + target.replace(/^@?/, "@");
  const parsed = new URL(target);
  if (parsed.protocol !== "https:" || !["youtube.com","www.youtube.com","m.youtube.com"].includes(parsed.hostname) || parsed.username || parsed.password || parsed.port) throw new Error("Podaj adres HTTPS kanału YouTube.");
  const response = await fetch(parsed, { redirect: "error", headers: { "User-Agent": "Mozilla/5.0" } });
  if (!response.ok) throw new Error("Nie udało się otworzyć strony kanału YouTube.");
  const html = await response.text();
  const match = html.match(/channel_id=(UC[0-9A-Za-z_-]{22})/) ?? html.match(/"channelId":"(UC[0-9A-Za-z_-]{22})"/);
  if (!match) throw new Error("Nie udało się odnaleźć ID kanału na tej stronie. Sprawdź link.");
  const titleMatch = html.match(/<meta property="og:title" content="([^"]*)"/);
  return { channelId: match[1], title: titleMatch ? titleMatch[1].replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'") : "" };
}
function extractVideoId(input: string) {
  const trimmed = input.trim();
  const patterns = [/(?:v=|\/shorts\/|youtu\.be\/)([A-Za-z0-9_-]{11})/, /^([A-Za-z0-9_-]{11})$/];
  for (const pattern of patterns) {
    const match = trimmed.match(pattern);
    if (match) return match[1];
  }
  return null;
}
async function fetchVideoMeta(videoId: string) {
  const response = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${videoId}`)}&format=json`);
  if (!response.ok) throw new Error("Nie znaleziono tego filmu na YouTube.");
  const data = await response.json() as { title: string; author_name: string };
  return { title: data.title, author: data.author_name };
}
async function subscribeYoutube(channelId: string, callback: string, env: Env) {
  const form = new URLSearchParams({
    "hub.callback": callback, "hub.topic": `https://www.youtube.com/xml/feeds/videos.xml?channel_id=${channelId}`,
    "hub.mode": "subscribe", "hub.verify": "async", "hub.secret": env.YOUTUBE_WEBSUB_SECRET, "hub.lease_seconds": "432000"
  });
  const response = await fetch("https://pubsubhubbub.appspot.com/subscribe", { method: "POST", body: form });
  if (!response.ok) throw new Error("YouTube (WebSub) nie przyjął subskrypcji.");
}
function templateText(value:string, vars:Record<string,string>){return value.replace(/\{(streamer|kategoria|tytul|link)\}/g,(match,key)=>vars[key]??match).slice(0,2000);}
async function freshYoutubeThumbnail(id: string): Promise<Blob> {
  // Fetch a new copy rather than reusing Discord’s cached remote image URL.
  for (const quality of ["maxresdefault", "hqdefault"]) {
    try {
      const image = await fetch(`https://i.ytimg.com/vi/${encodeURIComponent(id)}/${quality}.jpg?refresh=${crypto.randomUUID()}`, { redirect:"error", signal:AbortSignal.timeout(8000) });
      if (!image.ok || !/^image\/jpeg(?:;|$)/i.test(image.headers.get("content-type") ?? "")) continue;
      const length = Number(image.headers.get("content-length") || 0);
      if (length > 4 * 1024 * 1024) continue;
      const blob = await image.blob();
      if (blob.size > 0 && blob.size <= 4 * 1024 * 1024) return blob;
    } catch { /* Try the lower-resolution thumbnail. */ }
  }
  throw new Error("Nie udało się pobrać aktualnej miniatury YouTube. Pingu nie wysłano.");
}
async function discordYoutube(row: YoutubeChannel, video: { id: string; title: string; author: string } | null, test = false, refreshThumbnail = false) {
  if (!row.webhook_url) throw new Error("Brakuje webhooka Discord dla tego kanału.");
  const target = row.webhook_url + (row.webhook_url.includes("?") ? "&" : "?") + "wait=true&with_components=true";
  const role = !test && row.role_id ? `<@&${row.role_id}>` : "";
  const mention = !test && row.role_id ? { parse: [], roles: [row.role_id] } : { parse: [] };
  const id = video?.id ?? "dQw4w9WgXcQ";
  const title = video?.title ?? (test ? "To jest wiadomość testowa" : "Nowy film");
  const author = video?.author ?? row.channel_title;
  const thumbnail = refreshThumbnail && video && !test ? await freshYoutubeThumbnail(id) : undefined;
  const payload = {
    content: role, allowed_mentions: mention,
    embeds: [{
      author: { name: author }, title,
      url: `https://www.youtube.com/watch?v=${id}`, description: templateText(row.message_text,{streamer:author,tytul:title,link:"https://www.youtube.com/watch?v="+id}),
      color: row.color, image: { url: thumbnail ? "attachment://youtube-thumbnail.jpg" : `https://i.ytimg.com/vi/${id}/hqdefault.jpg` }
    }],
    components: [{ type: 1, components: [{ type: 2, style: 5, label: "Obejrzyj film", url: `https://www.youtube.com/watch?v=${id}` }] }]
  };
  const response = await sendDiscord(target, payload, thumbnail);
  if (!response.ok) throw new Error("Discord odrzucił wiadomość (sprawdź webhook i uprawnienia roli).");
}
async function discord(channel: Channel, origin: string, stream: Awaited<ReturnType<typeof twitchStream>>, test = false) {
  if (!channel.webhook_url) throw new Error("Brakuje webhooka Discord dla tego kanału.");
  const target = channel.webhook_url + (channel.webhook_url.includes("?") ? "&" : "?") + "wait=true&with_components=true";
  const role = !test && channel.role_id ? `<@&${channel.role_id}>` : "";
  const mention = !test && channel.role_id ? { parse: [], roles: [channel.role_id] } : { parse: [] };

  const title = stream?.title ?? (test ? "To jest wiadomość testowa" : "Stream trwa");
  const game = stream?.game_name || "Just Chatting";
  const viewers = stream?.viewer_count ?? 0;
  const thumbnail = stream?.thumbnail_url.replace("{width}", "1280").replace("{height}", "720");
  const login = stream?.user_login ?? channel.twitch_login;
  const payload = {
    content: role, allowed_mentions: mention,
    embeds: [...(channel.banner_key ? [{image:{url:`${origin}/assets/${encodeURIComponent(channel.banner_key)}`},color:channel.color}] : []), {
      author: { name: stream?.user_name ?? (channel.display_name || channel.twitch_login) }, title,
      url: `https://www.twitch.tv/${login}`, description: templateText(channel.message_text,{streamer:stream?.user_name||channel.display_name||login,kategoria:game,tytul:title,link:"https://www.twitch.tv/"+login}),
      color: channel.color,
      fields: [{ name: "Kategoria", value: game, inline: true }, { name: "Widzowie", value: String(viewers), inline: true }],
      ...(thumbnail ? { image: { url: thumbnail } } : {})
    }],
    components: [{ type: 1, components: [{ type: 2, style: 5, label: "Oglądaj teraz", url: `https://www.twitch.tv/${login}` }] }]
  };
  const response = await sendDiscord(target, payload);
  if (!response.ok) throw new Error("Discord odrzucił wiadomość (sprawdź webhook i uprawnienia roli).");
}

async function sendDiscord(target:string,payload:unknown,thumbnail?:Blob) {
  const u = new URL(target);
  if (u.protocol !== "https:" || !["discord.com","discordapp.com","canary.discord.com","ptb.discord.com","canary.discordapp.com","ptb.discordapp.com"].includes(u.hostname) || u.username || u.password || u.port || !/^\/api\/webhooks\/\d+\/[A-Za-z0-9_-]+$/.test(u.pathname)) throw new Error("Niepoprawny webhook Discord");
  if (thumbnail) {
    const form = new FormData();
    form.append("payload_json", JSON.stringify(payload));
    form.append("files[0]", thumbnail, "youtube-thumbnail.jpg");
    return fetch(u, {method:"POST",redirect:"error",body:form,signal:AbortSignal.timeout(12000)});
  }
  return fetch(u, {method:"POST",redirect:"error",headers:{"content-type":"application/json"},body:JSON.stringify(payload),signal:AbortSignal.timeout(12000)});
}
function validWebhook(value:string) {
  try {
    const u = new URL(value);
    return u.protocol === "https:" && ["discord.com","discordapp.com","canary.discord.com","ptb.discord.com","canary.discordapp.com","ptb.discordapp.com"].includes(u.hostname) && !u.username && !u.password && !u.port && /^\/api\/webhooks\/\d+\/[A-Za-z0-9_-]+$/.test(u.pathname);
  } catch {return false;}
}
function validColor(value:unknown) {
  const n = Number(value);
  return Number.isInteger(n) && n >= 0 && n <= 0xffffff ? n : 10181046;
}
async function ensureSchema(env:Env) {
  await env.DB.batch([
    env.DB.prepare("CREATE TABLE IF NOT EXISTS channels(twitch_login TEXT PRIMARY KEY,enabled INTEGER NOT NULL DEFAULT 1,role_id TEXT NOT NULL DEFAULT '',message_text TEXT NOT NULL DEFAULT 'Wbijaj na stream! ✨',display_name TEXT NOT NULL DEFAULT '',banner_key TEXT,webhook_url TEXT NOT NULL DEFAULT '',color INTEGER NOT NULL DEFAULT 10181046,updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS received_events(event_id TEXT PRIMARY KEY,received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS banners(banner_key TEXT PRIMARY KEY,content BLOB NOT NULL,content_type TEXT NOT NULL)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS sessions(token_hash TEXT PRIMARY KEY,account_id TEXT NOT NULL,credential_tag TEXT NOT NULL,expires_at INTEGER NOT NULL)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS login_limits(key TEXT PRIMARY KEY,window INTEGER NOT NULL,count INTEGER NOT NULL)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS delivery_queue(event_key TEXT PRIMARY KEY,kind TEXT NOT NULL,recipient TEXT NOT NULL,payload TEXT NOT NULL,origin TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'pending',attempts INTEGER NOT NULL DEFAULT 0,next_at INTEGER NOT NULL,updated_at INTEGER NOT NULL)"),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS delivery_due ON delivery_queue(status,next_at)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS youtube_channels(account_key TEXT PRIMARY KEY,channel_url TEXT NOT NULL DEFAULT '',channel_id TEXT NOT NULL DEFAULT '',channel_title TEXT NOT NULL DEFAULT '',enabled INTEGER NOT NULL DEFAULT 0,role_id TEXT NOT NULL DEFAULT '',message_text TEXT NOT NULL DEFAULT '',webhook_url TEXT NOT NULL DEFAULT '',color INTEGER NOT NULL DEFAULT 10181046,lease_expires TEXT,updated_at TEXT DEFAULT CURRENT_TIMESTAMP)")
  ]);
  const cols = (await env.DB.prepare("PRAGMA table_info(channels)").all<{name:string}>()).results;
  if (!cols.some(c=>c.name==="display_name")) {
    try {await env.DB.prepare("ALTER TABLE channels ADD COLUMN display_name TEXT NOT NULL DEFAULT ''").run();}
    catch(e) {const check=(await env.DB.prepare("PRAGMA table_info(channels)").all<{name:string}>()).results;if(!check.some(c=>c.name==="display_name")) throw e;}
  }
  await env.DB.batch([
    env.DB.prepare("INSERT OR IGNORE INTO channels(twitch_login,enabled,role_id,message_text,display_name,banner_key,webhook_url,color) SELECT 'vivionyx',enabled,role_id,message_text,display_name,banner_key,webhook_url,color FROM channels WHERE twitch_login='vivionyxx'"),
    env.DB.prepare("INSERT OR IGNORE INTO channels(twitch_login) VALUES('vivionyx'),('shiroe_com'),('panszczesniak')"),
    env.DB.prepare("UPDATE channels SET enabled=0 WHERE twitch_login='vivionyxx' AND enabled<>0"),
    env.DB.prepare("INSERT OR IGNORE INTO youtube_channels(account_key) VALUES('panszczesniak'),('shiroe'),('vivi')")
  ]);
}
let schemaPromise:Promise<void>|null=null;
async function ready(env:Env) {if(!schemaPromise)schemaPromise=ensureSchema(env).catch(e=>{schemaPromise=null;throw e;});await schemaPromise;}
async function enqueue(env:Env,eventKey:string,kind:string,recipient:string,payload:unknown,origin:string) {
  await env.DB.prepare("INSERT OR IGNORE INTO delivery_queue(event_key,kind,recipient,payload,origin,next_at,updated_at) VALUES(?,?,?,?,?,?,?)").bind(eventKey,kind,recipient,JSON.stringify(payload),origin,Date.now(),Date.now()).run();
}
type Delivery = {event_key:string;kind:string;recipient:string;payload:string;origin:string;attempts:number};
async function deliver(env:Env,key:string) {
  const now=Date.now();
  const claim=await env.DB.prepare("UPDATE delivery_queue SET status='sending',attempts=attempts+1,next_at=?,updated_at=? WHERE event_key=? AND ((status='pending' AND next_at<=?) OR (status='sending' AND next_at<=?))").bind(now+120000,now,key,now,now).run();
  if(!claim.meta.changes)return;
  const job=await env.DB.prepare("SELECT * FROM delivery_queue WHERE event_key=?").bind(key).first<Delivery>();
  if(!job)return;
  try {
    if(job.kind==="twitch") {
      const channel=await env.DB.prepare("SELECT * FROM channels WHERE twitch_login=? AND enabled=1").bind(job.recipient).first<Channel>();
      if(channel){
        let stream:Awaited<ReturnType<typeof twitchStream>>=null;
        try {stream=await twitchStream(job.recipient,env);} catch(e){if(job.attempts<3)throw e;}
        if(!stream && job.attempts<3)throw new Error("Twitch stream metadata unavailable");
        await discord(channel,job.origin,stream);
      }
    } else {
      const row=await env.DB.prepare("SELECT * FROM youtube_channels WHERE account_key=? AND enabled=1").bind(job.recipient).first<YoutubeChannel>();
      if(row)await discordYoutube(row,JSON.parse(job.payload));
    }
    await env.DB.prepare("UPDATE delivery_queue SET status='delivered',updated_at=? WHERE event_key=?").bind(Date.now(),key).run();
  } catch(e) {
    console.error("Delivery failed",job.kind,job.recipient,job.attempts,e instanceof Error?e.message:"error");
    await env.DB.prepare("UPDATE delivery_queue SET status=?,next_at=?,updated_at=? WHERE event_key=?").bind(job.attempts>=8?"failed":"pending",Date.now()+Math.min(3600000,60000*2**Math.min(job.attempts,5)),Date.now(),key).run();
  }
}
async function adminApp(request: Request, env: Env) {
  const account = await getAccount(request, env);
  if (!account) return new Response(null, { status: 302, headers: { Location: "/login" } });
  return html(adminPage(account));
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    await ready(env);
    const url = new URL(request.url);
    if(url.pathname==="/health"){
      try{
        const failures=await env.DB.prepare("SELECT COUNT(*) AS n FROM delivery_queue WHERE status='failed' OR (status IN ('pending','sending') AND updated_at<?)").bind(Date.now()-3600000).first<{n:number}>();
        const stale=await env.DB.prepare("SELECT COUNT(*) AS n FROM youtube_channels WHERE enabled=1 AND channel_id<>'' AND (lease_expires IS NULL OR lease_expires<?)").bind(new Date().toISOString()).first<{n:number}>();
        const ok=!(failures?.n||stale?.n);
        return new Response(JSON.stringify({ok}),{status:ok?200:503,headers:{"content-type":"application/json","cache-control":"no-store","access-control-allow-origin":"https://admin.panszczesniak.pl","Vary":"Origin","X-Content-Type-Options":"nosniff"}});
      }catch{return new Response('{"ok":false}',{status:503,headers:{"content-type":"application/json","cache-control":"no-store","access-control-allow-origin":"https://admin.panszczesniak.pl","Vary":"Origin"}});}
    }
    if (url.pathname === "/favicon.png") {
      const bytes = Uint8Array.from(atob(FAVICON_B64), c => c.charCodeAt(0));
      return new Response(bytes, { headers: { "content-type": "image/png", "cache-control": "public, max-age=604800" } });
    }
    if (url.pathname.startsWith("/assets/")) {
      const banner = await env.DB.prepare("SELECT content, content_type FROM banners WHERE banner_key=?").bind(decodeURIComponent(url.pathname.slice(8))).first<{ content: ArrayBuffer; content_type: string }>();
      return banner && ["image/png","image/jpeg","image/webp"].includes(banner.content_type) ? new Response(banner.content, { headers: { "content-type": banner.content_type, "cache-control": "public, max-age=300", "X-Content-Type-Options":"nosniff" } }) : new Response("Nie znaleziono grafiki", { status: 404 });
    }
    if (url.pathname === "/eventsub" && request.method === "POST") return handleEventSub(request, env, ctx);
    const ytMatch = url.pathname.match(/^\/youtube-callback\/([a-z]+)$/i);
    if (ytMatch && request.method === "GET") return handleYoutubeVerify(request);
    if (ytMatch && request.method === "POST") return handleYoutubeNotification(request, env, ytMatch[1], ctx);
    if (url.pathname === "/login" && request.method === "GET") return html(loginPage());
    if (url.pathname === "/login" && request.method === "POST") {
      const form = await request.formData();
      const id = String(form.get("login") ?? "") as AccountId;
      const config = Object.hasOwn(ACCOUNTS,id) ? ACCOUNTS[id] : undefined;
      const password = String(form.get("password") ?? "");
      const limitKey=await sha256(request.headers.get("CF-Connecting-IP") || "unknown");
      const window=Math.floor(Date.now()/900000);
      const attempt=await env.DB.prepare("INSERT INTO login_limits(key,window,count) VALUES(?,?,1) ON CONFLICT(key) DO UPDATE SET count=CASE WHEN window=excluded.window THEN count+1 ELSE 1 END,window=excluded.window RETURNING count").bind(limitKey,window).first<{count:number}>();
      if((attempt?.count??0)>10)return html(loginPage("Za dużo prób. Spróbuj za 15 minut."),429);
      if (!config || !env.SESSION_SECRET || !env[config.passwordEnv] || !password || !same(password, env[config.passwordEnv])) return html(loginPage("Nieprawidłowe konto lub hasło."), 401);
      const token=[...crypto.getRandomValues(new Uint8Array(32))].map(x=>x.toString(16).padStart(2,"0")).join("");
      await env.DB.prepare("INSERT INTO sessions(token_hash,account_id,credential_tag,expires_at) VALUES(?,?,?,?)").bind(await sha256(token),id,await hmacHex(env.SESSION_SECRET,id+":"+env[config.passwordEnv]),Date.now()+2592000000).run();
      return new Response(null, { status: 302, headers: { Location: "/admin", "Set-Cookie": `stream_pings_session=${id}.${token}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=2592000` } });
    }
    if (url.pathname === "/logout") {
      const token=cookie(request,"stream_pings_session")?.split(".")[1];
      if(token)await env.DB.prepare("DELETE FROM sessions WHERE token_hash=?").bind(await sha256(token)).run();
      return new Response(null,{status:302,headers:{Location:"/login","Set-Cookie":"stream_pings_session=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0"}});
    }
    if (url.pathname === "/" || url.pathname === "/admin") return adminApp(request, env);
    if (!url.pathname.startsWith("/api/")) return new Response("Nie znaleziono", { status: 404 });
    const account = await getAccount(request, env);
    if (!account) return json({ error: "Brak dostępu" }, 401);
    if(url.pathname==="/api/integrations" && request.method==="GET"){
      const channels=(await env.DB.prepare("SELECT * FROM channels WHERE enabled=1").all<Channel>()).results.filter(x=>canAccess(account,x.twitch_login));
      const youtube=(await env.DB.prepare("SELECT * FROM youtube_channels WHERE enabled=1").all<YoutubeChannel>()).results.filter(x=>canAccessYoutube(account,x.account_key));
      async function probe(webhook:string){
        if(!webhook||!validWebhook(webhook))return "not_configured";
        try{const r=await fetch(webhook,{redirect:"error",signal:AbortSignal.timeout(6000)});return r.ok?"ok":"http_"+r.status;}catch{return "unavailable";}
      }
      const results=await Promise.all([...channels.map(async x=>({kind:"Twitch",name:x.twitch_login,webhook:await probe(x.webhook_url),subscription:"not_checked"})),...youtube.map(async x=>({kind:"YouTube",name:x.account_key,webhook:await probe(x.webhook_url),subscription:!x.channel_id?"not_configured":x.lease_expires&&Date.parse(x.lease_expires)>Date.now()?"lease_current":"lease_expired"}))]);
      // One subscription list, rather than creating a new OAuth token per channel.
      try{
        const token=await twitchToken(env);
        const headers={"Client-Id":env.TWITCH_CLIENT_ID,Authorization:"Bearer "+token};
        const users=await fetch("https://api.twitch.tv/helix/users?"+channels.map(x=>"login="+encodeURIComponent(x.twitch_login)).join("&"),{headers,signal:AbortSignal.timeout(8000)});
        if(!users.ok)throw Error("Twitch lookup");
        const ids=(await users.json() as {data:{login:string;id:string}[]}).data;
        const subs=await fetch("https://api.twitch.tv/helix/eventsub/subscriptions?type=stream.online",{headers,signal:AbortSignal.timeout(8000)});
        if(!subs.ok)throw Error("Twitch subscriptions");
        const data=(await subs.json() as {data:{status:string;condition:{broadcaster_user_id:string};transport:{callback?:string}}[]}).data;
        for(const r of results.filter(x=>x.kind==="Twitch")){
          const id=ids.find(x=>x.login===r.name)?.id;
          const ours=data.find(x=>x.condition.broadcaster_user_id===id&&x.transport.callback===(env.PUBLIC_ORIGIN||url.origin)+"/eventsub");
          r.subscription=ours?.status||"missing_or_not_listed";
        }
      }catch{for(const r of results.filter(x=>x.kind==="Twitch"))r.subscription="unavailable";}
      return json(results);
    }
    if(url.pathname==="/api/deliveries" && request.method==="GET"){
      const all=(await env.DB.prepare("SELECT event_key,kind,recipient,status,attempts,updated_at FROM delivery_queue ORDER BY updated_at DESC LIMIT 200").all<{event_key:string;kind:string;recipient:string;status:string;attempts:number;updated_at:number}>()).results;
      return json(all.filter(x=>x.kind==="twitch"?canAccess(account,x.recipient):canAccessYoutube(account,x.recipient)));
    }
    if(url.pathname==="/api/deliveries/retry" && request.method==="POST"){
      const body=await request.json() as {key?:string};
      const job=await env.DB.prepare("SELECT kind,recipient,status FROM delivery_queue WHERE event_key=?").bind(String(body.key||"")).first<{kind:string;recipient:string;status:string}>();
      if(!job || !(job.kind==="twitch"?canAccess(account,job.recipient):canAccessYoutube(account,job.recipient)))return json({error:"Brak dostępu"},403);
      if(job.status!=="failed")return json({error:"Powiadomienie nie jest w stanie failed"},409);
      await env.DB.prepare("UPDATE delivery_queue SET status='pending',attempts=0,next_at=?,updated_at=? WHERE event_key=? AND status='failed'").bind(Date.now(),Date.now(),body.key).run();
      ctx.waitUntil(deliver(env,String(body.key)));
      return json({ok:true});
    }
    if (url.pathname === "/api/me" && request.method === "GET") return json({ id: account.id, label: account.label, channels: account.channels });
    if (url.pathname === "/api/channels" && request.method === "GET") {
      const rows = (await env.DB.prepare("SELECT twitch_login, enabled, role_id, message_text, display_name, banner_key, color, CASE WHEN webhook_url <> '' THEN 1 ELSE 0 END AS has_webhook FROM channels ORDER BY twitch_login").all<{ twitch_login: string }>()).results;
      return json(rows.filter(r => canAccess(account, r.twitch_login)));
    }
    if (url.pathname === "/api/connect-twitch" && request.method === "POST") {
      if (account.channels !== "all") return json({ error: "Brak dostępu" }, 403);
      try {
        const active = (await env.DB.prepare("SELECT twitch_login FROM channels WHERE enabled=1").all<{ twitch_login: string }>()).results;
        for (const row of active) await subscribeToTwitch(row.twitch_login, url.origin + "/eventsub", env);
        return json({ ok: true });
      } catch (error) { return json({ error: error instanceof Error ? error.message : "Błąd Twitch" }, 400); }
    }
    if (url.pathname === "/api/youtube" && request.method === "GET") {
      const rows = (await env.DB.prepare("SELECT account_key, channel_url, channel_id, channel_title, enabled, role_id, message_text, color, lease_expires, CASE WHEN webhook_url <> '' THEN 1 ELSE 0 END AS has_webhook FROM youtube_channels ORDER BY account_key").all<{ account_key: string }>()).results;
      return json(rows.filter(r => canAccessYoutube(account, r.account_key)));
    }
    const ytApiMatch = url.pathname.match(/^\/api\/youtube\/([a-z]+)(\/test|\/ping)?$/i);
    if (ytApiMatch) {
      const key = ytApiMatch[1].toLowerCase();
      if (!canAccessYoutube(account, key)) return json({ error: "Brak dostępu do tego kanału" }, 403);
      const row = await env.DB.prepare("SELECT * FROM youtube_channels WHERE account_key=?").bind(key).first<YoutubeChannel>();
      if (!row) return json({ error: "Nie znaleziono kanału" }, 404);
      if (ytApiMatch[2] === "/test" && request.method === "POST") {
        try { await discordYoutube(row, null, true); return json({ ok: true }); } catch (error) { return json({ error: error instanceof Error ? error.message : "Błąd" }, 400); }
      }
      if (ytApiMatch[2] === "/ping" && request.method === "POST") {
        try {
          const body = await request.json() as { video_url?: string };
          const videoId = extractVideoId(String(body.video_url ?? ""));
          if (!videoId) return json({ error: "Nie rozpoznano linku do filmu YouTube." }, 400);
          const meta = await fetchVideoMeta(videoId);
          await discordYoutube(row, { id: videoId, title: meta.title, author: meta.author }, false, true);
          await env.DB.prepare("INSERT OR IGNORE INTO received_events(event_id) VALUES(?)").bind("yt:"+key+":"+videoId).run();
          return json({ ok: true });
        } catch (error) { return json({ error: error instanceof Error ? error.message : "Błąd" }, 400); }
      }
      if (!ytApiMatch[2] && request.method === "PUT") {
        const body = await request.json() as Partial<YoutubeChannel>;
        const role = String(body.role_id ?? "").trim(), webhook = String(body.webhook_url ?? "").trim();
        const channelUrl = String(body.channel_url ?? "").trim();
        if (role && !/^\d{17,20}$/.test(role)) return json({ error: "ID roli powinno składać się z 17–20 cyfr." }, 400);
        if (webhook && !validWebhook(webhook)) return json({ error: "To nie wygląda na URL webhooka Discord." }, 400);
        let channelId = row.channel_id, channelTitle = row.channel_title, lease = row.lease_expires;
        if (channelUrl && channelUrl !== row.channel_url) {
          try {
            const resolved = await resolveYoutubeChannelId(channelUrl);
            await subscribeYoutube(resolved.channelId, url.origin + "/youtube-callback/" + key, env);
            channelId = resolved.channelId; channelTitle = resolved.title;
            lease = new Date(Date.now() + 432000 * 1000).toISOString();
          } catch (error) { return json({ error: error instanceof Error ? error.message : "Błąd YouTube" }, 400); }
        }
        await env.DB.prepare("UPDATE youtube_channels SET enabled=?, role_id=?, message_text=?, webhook_url=?, color=?, channel_url=?, channel_id=?, channel_title=?, lease_expires=?, updated_at=CURRENT_TIMESTAMP WHERE account_key=?")
          .bind(body.enabled ? 1 : 0, role, String(body.message_text ?? "").slice(0, 2000), webhook || row.webhook_url, validColor(body.color), channelUrl || row.channel_url, channelId, channelTitle, lease, key).run();
        return json({ ok: true });
      }
    }
    const match = url.pathname.match(/^\/api\/channels\/([a-z0-9_]+)(\/banner|\/test)?$/i);
    if (!match) return json({ error: "Nie znaleziono" }, 404);
    const login = match[1].toLowerCase();
    if (!canAccess(account, login)) return json({ error: "Brak dostępu do tego kanału" }, 403);
    const channel = await env.DB.prepare("SELECT * FROM channels WHERE twitch_login = ?").bind(login).first<Channel>();
    if (!channel) return json({ error: "Nie znaleziono kanału" }, 404);
    if (match[2] === "/banner" && request.method === "POST") {
      const form = await request.formData(), file = form.get("banner");
      if (!(file instanceof File) || !["image/png","image/jpeg","image/webp"].includes(file.type) || file.size > 1900000) return json({ error: "Wgraj PNG, JPEG lub WebP do 1,9 MB." }, 400);
      const bytes=await file.arrayBuffer(), b=new Uint8Array(bytes);
      const png=b.length>=8 && [137,80,78,71,13,10,26,10].every((x,i)=>b[i]===x);
      const jpg=b.length>=3 && b[0]===255 && b[1]===216 && b[2]===255;
      const webp=b.length>=12 && String.fromCharCode(...b.slice(0,4))==="RIFF" && String.fromCharCode(...b.slice(8,12))==="WEBP";
      if(!((file.type==="image/png"&&png)||(file.type==="image/jpeg"&&jpg)||(file.type==="image/webp"&&webp)))return json({error:"Nieprawidłowy format obrazu."},400);
      const key = `${login}-${crypto.randomUUID()}.${file.name.split(".").pop()?.toLowerCase() || "png"}`;
      const statements=[env.DB.prepare("INSERT INTO banners(banner_key, content, content_type) VALUES (?, ?, ?)").bind(key,bytes,file.type),env.DB.prepare("UPDATE channels SET banner_key=?, updated_at=CURRENT_TIMESTAMP WHERE twitch_login=?").bind(key,login)];
      if(channel.banner_key)statements.push(env.DB.prepare("DELETE FROM banners WHERE banner_key=?").bind(channel.banner_key));
      await env.DB.batch(statements);
      return json({ ok: true, banner_key: key });
    }
    if (match[2] === "/test" && request.method === "POST") {
      try { await discord(channel, url.origin, await twitchStream(login, env), true); return json({ ok: true }); } catch (error) { return json({ error: error instanceof Error ? error.message : "Błąd" }, 400); }
    }
    if (!match[2] && request.method === "PUT") {
      const body = await request.json() as Partial<Channel>;
      const role = String(body.role_id ?? "").trim(), webhook = String(body.webhook_url ?? "").trim();
      if (role && !/^\d{17,20}$/.test(role)) return json({ error: "ID roli powinno składać się z 17–20 cyfr." }, 400);
      if (webhook && !validWebhook(webhook)) return json({ error: "To nie wygląda na URL webhooka Discord." }, 400);
      await env.DB.prepare("UPDATE channels SET enabled=?, role_id=?, message_text=?, display_name=?, webhook_url=?, color=?, updated_at=CURRENT_TIMESTAMP WHERE twitch_login=?").bind(body.enabled ? 1 : 0, role, String(body.message_text ?? "").slice(0, 2000), String(body.display_name ?? "").slice(0, 100), webhook || channel.webhook_url, validColor(body.color), login).run();
      return json({ ok: true });
    }
    return json({ error: "Nieobsługiwana operacja" }, 405);
  },
  async scheduled(event: ScheduledController, env: Env, ctx: ExecutionContext) {
    await ready(env);
    const now=Date.now();
    const jobs=(await env.DB.prepare("SELECT event_key FROM delivery_queue WHERE status IN ('pending','sending') AND next_at<=? ORDER BY next_at LIMIT 4").bind(now).all<{event_key:string}>()).results;
    for(const job of jobs)await deliver(env,job.event_key);
    if(event.cron!=="0 6 * * *")return;
    ctx.waitUntil(reconcileTwitch(env,env.PUBLIC_ORIGIN || "https://pssp.viriacci.workers.dev"));
    await env.DB.batch([
      env.DB.prepare("DELETE FROM sessions WHERE expires_at<=?").bind(now),
      env.DB.prepare("DELETE FROM login_limits WHERE window<?").bind(Math.floor(now/900000)-4),
      env.DB.prepare("DELETE FROM delivery_queue WHERE status='delivered' AND updated_at<?").bind(now-30*86400000),
      env.DB.prepare("DELETE FROM received_events WHERE received_at<datetime('now','-30 days')")
    ]);
    const soon = new Date(Date.now() + 2 * 24 * 3600 * 1000).toISOString();
    const rows = (await env.DB.prepare("SELECT account_key, channel_id FROM youtube_channels WHERE enabled=1 AND channel_id <> '' AND (lease_expires IS NULL OR lease_expires < ?)").bind(soon).all<{ account_key: string; channel_id: string }>()).results;
    for (const row of rows) {
      ctx.waitUntil((async () => {
        try {
          await subscribeYoutube(row.channel_id, `${env.PUBLIC_ORIGIN || "https://pssp.viriacci.workers.dev"}/youtube-callback/${row.account_key}`, env);
          await env.DB.prepare("UPDATE youtube_channels SET lease_expires=? WHERE account_key=?").bind(new Date(Date.now() + 432000 * 1000).toISOString(), row.account_key).run();
        } catch(e) { console.error("YouTube renewal failed",row.account_key,e instanceof Error?e.message:"error"); }
      })());
    }
  }
} satisfies ExportedHandler<Env>;

async function handleEventSub(request: Request, env: Env, ctx: ExecutionContext) {
  const raw = await request.text();
  const id = request.headers.get("Twitch-Eventsub-Message-Id") ?? "";
  const timestamp = request.headers.get("Twitch-Eventsub-Message-Timestamp") ?? "";
  const signature = request.headers.get("Twitch-Eventsub-Message-Signature") ?? "";
  if(!env.TWITCH_EVENTSUB_SECRET || !id || !Number.isFinite(Date.parse(timestamp)) || Math.abs(Date.now()-Date.parse(timestamp))>600000)return new Response("Invalid timestamp", {status:403});
  if (!same(signature, "sha256=" + await hmacHex(env.TWITCH_EVENTSUB_SECRET, id + timestamp + raw))) return new Response("Nieprawidłowy podpis", { status: 403 });
  const type = request.headers.get("Twitch-Eventsub-Message-Type");
  const body = JSON.parse(raw);
  if (type === "webhook_callback_verification") return new Response(body.challenge, { headers: { "content-type": "text/plain" } });
  if(type==="revocation"){console.warn("Twitch subscription revoked",body.subscription?.status);return new Response("OK");}
  if (type !== "notification" || body.subscription?.type !== "stream.online") return new Response("OK");
  const login = String(body.event?.broadcaster_user_login ?? "").toLowerCase();
  if(!/^[a-z0-9_]+$/.test(login))return new Response("Invalid event",{status:400});
  const previous=await env.DB.prepare("SELECT event_id FROM received_events WHERE event_id=?").bind(id).first();
  if(previous)return new Response("OK");
  const key="tw:"+login+":"+String(body.event?.id || id);
  const recent=await env.DB.prepare("SELECT event_key FROM delivery_queue WHERE kind='twitch' AND recipient=? AND status IN ('pending','sending','delivered') AND updated_at>? AND event_key<>? LIMIT 1").bind(login,Date.now()-10*60000,key).first();
  if(recent)return new Response("OK");
  await enqueue(env,key,"twitch",login,{},new URL(request.url).origin);
  ctx.waitUntil(deliver(env,key));
  return new Response("OK");
}

async function handleYoutubeVerify(request: Request) {
  const params = new URL(request.url).searchParams;
  const challenge = params.get("hub.challenge");
  if (!challenge) return new Response("Brak challenge", { status: 400 });
  return new Response(challenge, { headers: { "content-type": "text/plain" } });
}
async function handleYoutubeNotification(request: Request, env: Env, key: string, ctx: ExecutionContext) {
  const raw = await request.arrayBuffer();
  const signatureHeader = request.headers.get("X-Hub-Signature") ?? "";
  if(!env.YOUTUBE_WEBSUB_SECRET)return new Response("Missing secret",{status:503});
  const expected = "sha1=" + await hmacSha1Hex(env.YOUTUBE_WEBSUB_SECRET, raw);
  if (!same(signatureHeader, expected)) return new Response("Nieprawidłowy podpis", { status: 403 });
  const xml = new TextDecoder().decode(raw);
  const videoId = xml.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1];
  const title = xml.match(/<title>([^<]*)<\/title>/g)?.[1]?.replace(/<\/?title>/g, "");
  const author = xml.match(/<author>\s*<name>([^<]*)<\/name>/)?.[1];
  if (!videoId) return new Response("OK");
  const row = await env.DB.prepare("SELECT * FROM youtube_channels WHERE account_key=? AND enabled=1").bind(key).first<YoutubeChannel>();
  const channelId=xml.match(/<yt:channelId>([^<]+)<\/yt:channelId>/)?.[1];
  if(!row || !/^[A-Za-z0-9_-]{11}$/.test(videoId) || channelId!==row.channel_id)return new Response("OK");
  const eventKey="yt:"+key+":"+videoId;
  const previous=await env.DB.prepare("SELECT event_id FROM received_events WHERE event_id IN (?,?)").bind(eventKey,"yt:"+videoId).first();
  if(previous)return new Response("OK");
  await enqueue(env,eventKey,"youtube",key,{id:videoId,title:title??"Nowy film",author:author??row.channel_title},new URL(request.url).origin);
  ctx.waitUntil(deliver(env,eventKey));
  return new Response("OK");
}

const styles = `*{box-sizing:border-box}body{margin:0;background:#000000;color:#f2f2f2;font:16px "Segoe UI",system-ui,sans-serif}main{max-width:980px;margin:auto;padding:32px 20px}.login{max-width:420px;margin:12vh auto}.login form,.card{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:20px}h1{color:#f2f2f2;letter-spacing:.2px;margin:0}label{display:block;font-weight:600;margin:10px 0;color:#f2f2f2}input,textarea,select{display:block;width:100%;margin-top:7px;padding:10px;border:1px solid rgba(255,255,255,.14);border-radius:6px;background:#0d0d0f;color:#f2f2f2;font:inherit}input:focus,textarea:focus,select:focus{outline:none;border-color:#E3C048}textarea{min-height:85px;resize:vertical}.colorrow{margin-top:7px;display:flex;gap:8px;align-items:center}.colorrow input{margin-top:0}.colorrow input[type=color]{width:48px;height:38px;padding:2px;flex:none}.colorrow input[type=text]{flex:1;font-family:ui-monospace,monospace}button{border:0;border-radius:6px;background:#E3C048;color:#14120a;font-weight:700;padding:10px 14px;cursor:pointer;margin:5px 6px 0 0;transition:background .15s ease}button:hover{background:#43fbff}.secondary{background:rgba(255,255,255,.08);color:#f2f2f2}.secondary:hover{background:rgba(255,255,255,.16)}.danger{background:#b42318;color:#fff}.danger:hover{background:#d1281c}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px}.card h2{text-transform:none;margin-top:0;color:#E3C048;font-weight:700}.top{display:flex;align-items:center;justify-content:space-between;gap:10px}.hint{color:#9a9a9a;font-size:.9rem}.error{color:#ff9b9b}.ok{color:#92f0a6}.banner{width:100%;max-height:120px;object-fit:cover;border-radius:6px;margin:8px 0}.toast{position:fixed;bottom:24px;right:24px;background:#151512;border:1px solid rgba(255,255,255,.14);border-left:4px solid #E3C048;color:#f2f2f2;padding:12px 18px;border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,.5);font-size:.95rem;opacity:0;transform:translateY(8px);transition:opacity .25s ease,transform .25s ease;z-index:9999;max-width:320px}.toast.show{opacity:1;transform:translateY(0)}.toast.error{border-left-color:#ff5c5c}`;
const adminPage = (account: Account) => `<!doctype html><html lang="pl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="/favicon.png"><title>Stream Pings</title><style>${styles}</style><main><div class="top"><div><h1>Powiadomienia streamów</h1><p class="hint">Zalogowano jako: ${account.label}. Edytuj treść, role i banery. Zmiany zapisują się od razu.</p></div><div>${account.channels === "all" ? `<button id="connect" class="secondary">Podłącz Twitch</button>` : ""}<a href="/logout"><button class="secondary">Wyloguj</button></a></div></div><section id="channels" class="grid"></section><h1 style="margin-top:40px">Powiadomienia YouTube</h1><p class="hint">Podaj link do kanału (np. youtube.com/@nazwa) i zapisz — kanał zostanie automatycznie podłączony.</p><section id="youtube" class="grid"></section><h1 style="margin-top:40px">Stan integracji</h1><button id="checkIntegrations" class="secondary">Sprawdź połączenia</button><section id="integrationStatus" class="grid"></section><h1 style="margin-top:40px">Historia powiadomień</h1><button id="refreshHistory" class="secondary">Odśwież</button><section id="history" class="grid"></section><p class="hint">Zmienne: {streamer}, {tytul}, {kategoria}, {link}</p></main><script>
function toast(msg,isErr){const t=document.createElement('div');t.className='toast'+(isErr?' error':'');t.textContent=msg;document.body.appendChild(t);requestAnimationFrame(()=>t.classList.add('show'));setTimeout(()=>{t.classList.remove('show');setTimeout(()=>t.remove(),300)},2600)}
const el=document.querySelector('#channels');let channels=[];
const esc=s=>String(s??'').replace(/[&<>\"]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]));
async function api(url,opt){const r=await fetch(url,opt);const d=await r.json();if(!r.ok)throw Error(d.error||'Błąd');return d}
function render(){el.innerHTML=channels.map(c=>\`<article class="card"><h2>\${esc(c.twitch_login)}</h2><label><input data-f="enabled" type="checkbox" \${c.enabled?'checked':''}> Powiadomienia aktywne</label><label>ID roli<input data-f="role_id" inputmode="numeric" value="\${esc(c.role_id)}" placeholder="np. 123456789012345678"></label><label>Tekst<input data-f="message_text" value="\${esc(c.message_text)}"></label><label>Nazwa wyświetlana<input data-f="display_name" value="\${esc(c.display_name)}" placeholder="np. Vivi"></label><label>Kolor embeda<div class="colorrow"><input data-f="color" type="color" value="#\${Number(c.color).toString(16).padStart(6,'0')}"><input data-f="color_hex" type="text" maxlength="7" value="#\${Number(c.color).toString(16).padStart(6,'0')}" placeholder="#RRGGBB"></div></label><label>Webhook Discorda<input data-f="webhook_url" type="password" placeholder="\${c.has_webhook?'zapisany — wpisz tylko aby zmienić':'https://discord.com/api/webhooks/...'}"></label>\${c.banner_key?\`<img class="banner" src="/assets/\${encodeURIComponent(c.banner_key)}">\`:''}<label>Grafika nad embedem<input data-f="banner" type="file" accept="image/png,image/jpeg,image/webp"></label><button data-a="save">Zapisz</button><button class="secondary" data-a="test">Wyślij test</button></article>\`).join('')}
el.addEventListener('input',e=>{const t=e.target;if(t.dataset.f==='color'){const sib=t.parentElement.querySelector('[data-f="color_hex"]');if(sib)sib.value=t.value}if(t.dataset.f==='color_hex'){if(/^#[0-9a-fA-F]{6}$/.test(t.value)){const sib=t.parentElement.querySelector('[data-f="color"]');if(sib)sib.value=t.value}}})
el.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const card=b.closest('.card'),c=channels[[...el.children].indexOf(card)];try{if(b.dataset.a==='save'){const get=f=>card.querySelector('[data-f="'+f+'"]').value;await api('/api/channels/'+c.twitch_login,{method:'PUT',headers:{'content-type':'application/json'},body:JSON.stringify({enabled:card.querySelector('[data-f="enabled"]').checked,role_id:get('role_id'),message_text:get('message_text'),display_name:get('display_name'),webhook_url:get('webhook_url'),color:parseInt(get('color').slice(1),16)})});const file=card.querySelector('[data-f="banner"]').files[0];if(file){const f=new FormData();f.append('banner',await compressBanner(file));await api('/api/channels/'+c.twitch_login+'/banner',{method:'POST',body:f})}await load();toast('Zapisano.')}else{await api('/api/channels/'+c.twitch_login+'/test',{method:'POST'});toast('Wysłano test.')}}catch(x){toast(x.message,true)}})
document.querySelector('#connect')?.addEventListener('click',async()=>{try{await api('/api/connect-twitch',{method:'POST'});toast('Twitch został podłączony.')}catch(x){toast(x.message,true)}})
const ytEl=document.querySelector('#youtube');let ytChannels=[];
function renderYt(){ytEl.innerHTML=ytChannels.map(c=>\`<article class="card"><h2>\${esc(c.account_key)}</h2><label><input data-f="enabled" type="checkbox" \${c.enabled?'checked':''}> Powiadomienia aktywne</label><label>Link do kanału YouTube<input data-f="channel_url" value="\${esc(c.channel_url)}" placeholder="np. youtube.com/@nazwa"></label>\${c.channel_id?\`<p class="hint">Podłączono: \${esc(c.channel_title||c.channel_id)}</p>\`:''}<label>ID roli<input data-f="role_id" inputmode="numeric" value="\${esc(c.role_id)}" placeholder="np. 123456789012345678"></label><label>Tekst<input data-f="message_text" value="\${esc(c.message_text)}"></label><label>Kolor embeda<div class="colorrow"><input data-f="color" type="color" value="#\${Number(c.color).toString(16).padStart(6,'0')}"><input data-f="color_hex" type="text" maxlength="7" value="#\${Number(c.color).toString(16).padStart(6,'0')}" placeholder="#RRGGBB"></div></label><label>Webhook Discorda<input data-f="webhook_url" type="password" placeholder="\${c.has_webhook?'zapisany — wpisz tylko aby zmienić':'https://discord.com/api/webhooks/...'}"></label><button data-a="save">Zapisz</button><button class="secondary" data-a="test">Wyślij test</button><hr style="border-color:rgba(255,255,255,.1);margin:16px 0"><label>Ping o istniejącym filmie (link)<input data-f="video_url" placeholder="https://www.youtube.com/watch?v=..."></label><button class="secondary" data-a="ping">Wyślij ping o tym filmie</button></article>\`).join('')}
ytEl.addEventListener('input',e=>{const t=e.target;if(t.dataset.f==='color'){const sib=t.parentElement.querySelector('[data-f="color_hex"]');if(sib)sib.value=t.value}if(t.dataset.f==='color_hex'){if(/^#[0-9a-fA-F]{6}$/.test(t.value)){const sib=t.parentElement.querySelector('[data-f="color"]');if(sib)sib.value=t.value}}})
ytEl.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const card=b.closest('.card'),c=ytChannels[[...ytEl.children].indexOf(card)];try{if(b.dataset.a==='save'){const get=f=>card.querySelector('[data-f="'+f+'"]').value;await api('/api/youtube/'+c.account_key,{method:'PUT',headers:{'content-type':'application/json'},body:JSON.stringify({enabled:card.querySelector('[data-f="enabled"]').checked,channel_url:get('channel_url'),role_id:get('role_id'),message_text:get('message_text'),webhook_url:get('webhook_url'),color:parseInt(get('color').slice(1),16)})});await loadYt();toast('Zapisano.')}else if(b.dataset.a==='test'){await api('/api/youtube/'+c.account_key+'/test',{method:'POST'});toast('Wysłano test.')}else if(b.dataset.a==='ping'){const video_url=card.querySelector('[data-f="video_url"]').value;await api('/api/youtube/'+c.account_key+'/ping',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({video_url})});toast('Wysłano ping o filmie z aktualną miniaturą.')}}catch(x){toast(x.message,true)}})
async function loadYt(){ytChannels=await api('/api/youtube');renderYt()}loadYt();
async function load(){channels=await api('/api/channels');render()}load();
const historyEl=document.querySelector('#history');
document.querySelector('#checkIntegrations').addEventListener('click',async e=>{const b=e.currentTarget;b.disabled=true;const box=document.querySelector('#integrationStatus');box.textContent='Sprawdzanie...';try{const rows=await api('/api/integrations');box.innerHTML=rows.map(r=>'<article class="card"><strong>'+esc(r.kind)+' · '+esc(r.name)+'</strong><p>Discord: '+esc(r.webhook)+'</p><p>Subskrypcja: '+esc(r.subscription)+'</p></article>').join('')||'<p>Brak aktywnych kanałów.</p>'}catch(x){box.textContent=x.message}finally{b.disabled=false}});
async function compressBanner(file){
  if(file.size<=1900000)return file;
  const image=await createImageBitmap(file);
  try{const canvas=document.createElement('canvas');let scale=Math.min(1,1600/Math.max(image.width,image.height));for(let i=0;i<5;i++){canvas.width=Math.max(1,Math.round(image.width*scale));canvas.height=Math.max(1,Math.round(image.height*scale));canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/webp',0.8-i*0.1));if(blob&&blob.size<=1900000)return new File([blob],'banner.webp',{type:'image/webp'});scale*=0.8;}throw Error('Nie udało się zmniejszyć grafiki poniżej 1,9 MB.');}finally{image.close();}
}
function updatePreview(card){
  let p=card.querySelector('.embed-preview');
  if(!p){p=document.createElement('div');p.className='embed-preview';p.style.cssText='background:#202125;border-left:4px solid #E3C048;padding:12px;margin-top:12px;border-radius:5px';card.appendChild(p);}
  const val=f=>card.querySelector('[data-f="'+f+'"]')?.value||'';
  p.style.borderLeftColor=val('color')||'#E3C048';
  p.replaceChildren();
  const h=document.createElement('strong');h.textContent=val('display_name')||card.querySelector('h2')?.textContent||'Streamer';p.appendChild(h);
  const title=document.createElement('p');title.textContent='Przykładowy tytuł transmisji lub filmu';p.appendChild(title);
  const description=document.createElement('p');description.textContent=val('message_text').replace(/\{streamer\}/g,h.textContent).replace(/\{tytul\}/g,title.textContent).replace(/\{kategoria\}/g,'Just Chatting').replace(/\{link\}/g,'https://example.com');p.appendChild(description);
}
function previews(){document.querySelectorAll('#channels .card,#youtube .card').forEach(updatePreview);}
document.querySelector('main').addEventListener('input',e=>{const card=e.target.closest('#channels .card,#youtube .card');if(card)updatePreview(card);});
new MutationObserver(previews).observe(el,{childList:true});
new MutationObserver(previews).observe(ytEl,{childList:true});

async function loadHistory(){try{const rows=await api('/api/deliveries');historyEl.innerHTML=rows.length?rows.map((r,i)=>'<article class="card"><strong>'+esc(r.recipient)+'</strong> · '+esc(r.kind)+'<p>'+esc(r.status)+' · próby: '+Number(r.attempts)+'</p><p class="hint">'+esc(new Date(r.updated_at).toLocaleString('pl-PL'))+'</p>'+(r.status==='failed'?'<button data-retry="'+i+'">Ponów</button>':'')+'</article>').join(''):'<p>Brak powiadomień.</p>';historyEl.onclick=async e=>{const b=e.target.closest('[data-retry]');if(!b)return;b.disabled=true;try{await api('/api/deliveries/retry',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({key:rows[Number(b.dataset.retry)].event_key})});await loadHistory()}catch(x){toast(x.message,true);b.disabled=false}}}catch(x){historyEl.textContent='Nie udało się pobrać historii.'}}
document.querySelector('#refreshHistory').addEventListener('click',loadHistory);loadHistory();</script></html>`;
