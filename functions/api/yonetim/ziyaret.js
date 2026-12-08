// Admin-only site visit stats from the cookieless counter: unique visitors and page views per day (last 30 days),
// top pages and top referrers. A visitor hash only lives for one day, so multi-day totals add daily uniques.
import { json, uyeBul, yonetici } from "../../../lib/uye.js";
import { istanbulGunu } from "../ziyaret.js";

export async function onRequestGet({ request, env }) {
  const uye = await uyeBul(request, env);
  if (!yonetici(env, uye)) return json({ hata: "Yetkiniz yok." }, 403);
  const bas = istanbulGunu(Date.now() - 29 * 86400 * 1000);
  try {
    const [gunler, sayfalar, kaynaklar] = await Promise.all([
      env.DB.prepare("SELECT gun, COUNT(DISTINCT ziyaretci) AS tekil, COUNT(*) AS goruntulenme FROM ziyaretler WHERE gun >= ? GROUP BY gun ORDER BY gun").bind(bas).all(),
      env.DB.prepare("SELECT yol, COUNT(*) AS goruntulenme, COUNT(DISTINCT gun || ziyaretci) AS tekil FROM ziyaretler WHERE gun >= ? GROUP BY yol ORDER BY tekil DESC LIMIT 10").bind(bas).all(),
      env.DB.prepare("SELECT kaynak, COUNT(DISTINCT gun || ziyaretci) AS tekil FROM ziyaretler WHERE gun >= ? AND kaynak IS NOT NULL GROUP BY kaynak ORDER BY tekil DESC LIMIT 8").bind(bas).all(),
    ]);
    return json({ bugun: istanbulGunu(), gunler: gunler.results, sayfalar: sayfalar.results, kaynaklar: kaynaklar.results });
  } catch (h) {
    if (/no such table/i.test(String(h))) return json({ bugun: istanbulGunu(), gunler: [], sayfalar: [], kaynaklar: [] });
    return json({ hata: "Ziyaret verisi okunamadı." }, 500);
  }
}
