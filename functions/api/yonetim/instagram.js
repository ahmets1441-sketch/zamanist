// Admin-only Instagram stats for @basiclinkk: account totals for the last 28 days and per-post insights.
// Needs Cloudflare Pages secrets IG_TOKEN (Page token) and IG_USER_ID. The token never leaves the server.
// Results are cached for 30 minutes so reloading the admin page does not spend Graph API quota.
import { json, uyeBul, yonetici } from "../../../lib/uye.js";

const G = "https://graph.facebook.com/v21.0/";
const HESAP_METRIK = ["reach", "views", "profile_views", "accounts_engaged", "total_interactions", "website_clicks"];
const POST_METRIK = ["reach", "views", "saved", "shares", "total_interactions"];
const REEL_METRIK = [...POST_METRIK, "ig_reels_avg_watch_time"];

async function graph(yol, q, token) {
  const u = new URL(G + yol);
  for (const [k, v] of Object.entries({ ...q, access_token: token })) u.searchParams.set(k, v);
  const r = await fetch(u);
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error?.message || `HTTP ${r.status}`);
  return j;
}

// One metric per call: Instagram rejects the whole request when one metric is unsupported for a media type.
async function metrikler(id, liste, token, ek = {}) {
  const sonuc = {};
  await Promise.all(liste.map(async (m) => {
    try {
      const d = (await graph(`${id}/insights`, { metric: m, ...ek }, token)).data?.[0];
      sonuc[m] = d?.total_value?.value ?? d?.values?.[0]?.value ?? null;
    } catch {
      sonuc[m] = null;
    }
  }));
  return sonuc;
}

export async function topla(env) {
  const t = env.IG_TOKEN, u = env.IG_USER_ID;
  const simdi = Math.floor(Date.now() / 1000);
  const [hesap, ozet, medya] = await Promise.all([
    graph(u, { fields: "username,followers_count,media_count" }, t),
    metrikler(u, HESAP_METRIK, t, { period: "day", metric_type: "total_value", since: String(simdi - 28 * 86400), until: String(simdi) }),
    graph(`${u}/media`, { fields: "id,caption,permalink,timestamp,media_product_type,media_type,thumbnail_url,media_url,like_count,comments_count", limit: "12" }, t),
  ]);
  const postlar = await Promise.all((medya.data || []).map(async (m) => {
    const reel = m.media_product_type === "REELS";
    const s = await metrikler(m.id, reel ? REEL_METRIK : POST_METRIK, t);
    return {
      link: m.permalink,
      tarih: m.timestamp,
      tur: reel ? "Reel" : m.media_type === "CAROUSEL_ALBUM" ? "Carousel" : "Gönderi",
      baslik: (m.caption || "").split("\n")[0].slice(0, 90),
      gorsel: m.thumbnail_url || m.media_url || null,
      begeni: m.like_count ?? null,
      yorum: m.comments_count ?? null,
      erisim: s.reach, izlenme: s.views, kaydet: s.saved, paylas: s.shares, etkilesim: s.total_interactions,
      ortIzleme: s.ig_reels_avg_watch_time == null ? null : Math.round(s.ig_reels_avg_watch_time / 100) / 10,
    };
  }));
  return {
    hesap: { kullanici: hesap.username, takipci: hesap.followers_count, gonderi: hesap.media_count },
    son28: { erisim: ozet.reach, izlenme: ozet.views, profil: ozet.profile_views, etkilesen: ozet.accounts_engaged, etkilesim: ozet.total_interactions, siteTik: ozet.website_clicks },
    postlar,
    alindi: new Date().toISOString(),
  };
}

export async function onRequestGet({ request, env, waitUntil }) {
  const uye = await uyeBul(request, env);
  if (!yonetici(env, uye)) return json({ hata: "Yetkiniz yok." }, 403);
  if (!env.IG_TOKEN || !env.IG_USER_ID) return json({ kapali: true, hata: "Instagram bağlantısı kurulmadı (IG_TOKEN, IG_USER_ID)." }, 503);
  const yenile = new URL(request.url).searchParams.has("yenile");
  const anahtar = new Request("https://zamanist.com/__onbellek/yonetim-instagram");
  const cache = caches.default;
  if (!yenile) {
    const eski = await cache.match(anahtar);
    if (eski) return json(await eski.json());
  }
  try {
    const veri = await topla(env);
    waitUntil(cache.put(anahtar, new Response(JSON.stringify(veri), { headers: { "Cache-Control": "max-age=1800" } })));
    return json(veri);
  } catch (h) {
    return json({ hata: "Instagram verisi alınamadı: " + h.message }, 502);
  }
}
