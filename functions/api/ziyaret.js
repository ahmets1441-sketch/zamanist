// Cookieless page-view beacon. Stores the path, the referrer host and a visitor hash that changes every day,
// so a person is counted once per day without storing an IP, a cookie or anything that links days together.
import { json, sha256 } from "../../lib/uye.js";

const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|whatsapp|telegram|curl|wget|python|go-http/i;
const TABLO = `CREATE TABLE IF NOT EXISTS ziyaretler (gun TEXT NOT NULL, ziyaretci TEXT NOT NULL, yol TEXT NOT NULL, kaynak TEXT, tarih INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS ziyaretler_gun ON ziyaretler (gun);`;

export const istanbulGunu = (ms = Date.now()) => new Date(ms + 3 * 3600 * 1000).toISOString().slice(0, 10);

export async function onRequestPost({ request, env }) {
  if (!env.DB) return new Response(null, { status: 204 });
  const ua = request.headers.get("User-Agent") || "";
  if (!ua || BOT.test(ua)) return new Response(null, { status: 204 });
  const g = await request.json().catch(() => ({}));
  const yol = typeof g.yol === "string" && g.yol.startsWith("/") ? g.yol.split(/[?#]/)[0].slice(0, 200) : null;
  if (!yol || yol.startsWith("/yonetim")) return new Response(null, { status: 204 });
  let kaynak = null;
  try {
    const h = new URL(g.ref).hostname.replace(/^www\./, "");
    if (h && !h.endsWith("zamanist.com") && !h.endsWith("zamanist.pages.dev")) kaynak = h.slice(0, 100);
  } catch {}
  const gun = istanbulGunu();
  const ip = request.headers.get("CF-Connecting-IP") || "";
  const ziyaretci = (await sha256(`${env.ZIYARET_TUZU || env.IP_TUZU || "zamanist"}|${gun}|${ip}|${ua}`)).slice(0, 32);
  const ekle = () => env.DB.prepare("INSERT INTO ziyaretler (gun, ziyaretci, yol, kaynak, tarih) VALUES (?, ?, ?, ?, ?)")
    .bind(gun, ziyaretci, yol, kaynak, Math.floor(Date.now() / 1000)).run();
  try {
    await ekle();
  } catch (h) {
    if (!/no such table/i.test(String(h))) return json({ hata: "kaydedilemedi" }, 500);
    await env.DB.exec(TABLO);
    await ekle();
  }
  return new Response(null, { status: 204 });
}
