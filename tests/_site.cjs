// Builds the site once per test process and reads pages from _site.
const { execSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const kok = path.join(__dirname, "..");
let kuruldu = false;
const sayfa = (url) => {
  if (!kuruldu) {
    execSync("npx @11ty/eleventy --quiet", { cwd: kok, stdio: "pipe" });
    kuruldu = true;
  }
  return fs.readFileSync(path.join(kok, "_site", url, "index.html"), "utf8");
};
const say = (html, re) => (html.match(re) || []).length;
// Visible text only: drop scripts, styles and tags.
const metin = (html) => html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ");
const podyumBolumu = (html) => {
  const i = html.indexOf('data-podyum');
  if (i < 0) return "";
  const bas = html.lastIndexOf("<section", i);
  return html.slice(bas, html.indexOf("</section>", i) + 10);
};

// URL of the newest Basiclink outfit post (tags include kombinlerim), by front-matter date.
const kombinler = () => {
  const d = path.join(kok, "src/basiclink");
  return fs.readdirSync(d).filter((f) => f.endsWith(".md")).map((f) => {
    const on = fs.readFileSync(path.join(d, f), "utf8").split("---")[1] || "";
    return { url: `/basiclink/${f.slice(0, -3)}/`, tarih: (on.match(/^date:\s*(\S+)/m) || [])[1] || "", kombin: /^tags:.*kombinlerim/m.test(on), look: /^looklar:/m.test(on) };
  }).filter((p) => p.kombin).sort((a, b) => b.tarih.localeCompare(a.tarih));
};
const enYeniKombin = () => kombinler()[0].url;
// Runway post, same rule as vitrinPostu in src/_lib/podyum.js: newest post with looks, else newest outfit.
const vitrinUrl = () => (kombinler().find((p) => p.look) || kombinler()[0]).url;

module.exports = { sayfa, say, metin, podyumBolumu, kok, enYeniKombin, vitrinUrl };
