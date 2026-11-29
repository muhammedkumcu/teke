#!/usr/bin/env node
// Onay aracı: onay listesini gösterir; KULLANICI bir maddeyi listeden çıkarır.
// Onay listesi (ayar.json → onay.desenler) her seferinde kullanıcıya sorulan komutları tutar. Listeye madde eklemek ya da
// bir deseni daraltmak orkestratörün işidir (ayarı düzenler). Listeden madde ÇIKARMAK ise bir sınırı kaldırmaktır:
// bunu oturum kendisi yapmaz, hazır komutu kullanıcıya verir ve kullanıcı çalıştırır.
//
//   node .claude/teke/araclar/onay.js               listeyi numaralarıyla gösterir
//   node .claude/teke/araclar/onay.js --cikar 1     1 numaralı maddeyi çıkarır (kullanıcı çalıştırır)
//
// İngilizce seçenek: --remove.
const fs = require("fs");
const path = require("path");
const { projeKoku, jsonOku, paket, m, bayraklariCevir } = require("../kancalar/ortak");

bayraklariCevir();
const kok = projeKoku({});
const P = paket(kok);
const yol = path.join(kok, ".claude", "teke", "ayar.json");
const bitir = (s, kod = 0) => { console.log(s); process.exit(kod); };

let ayar;
try { ayar = jsonOku(yol); } catch { bitir(m("onay.okunamadi", "Ayar dosyası okunamadı: {yol}", { yol }), 2); }
const desenler = (ayar.onay && Array.isArray(ayar.onay.desenler) ? ayar.onay.desenler : []);
const kim = (d) => {
  const ham = Array.isArray(d.kimde) ? d.kimde : [d.kimde || "orkestrator"];
  return ham.map((x) => P.rolAdlari[{ code: "kod", design: "tasarim", orchestrator: "orkestrator" }[x] || x] || x).join(", ");
};
const liste = (ds) => (ds.length
  ? ds.map((d, i) => `  ${i + 1}. ${d.ad || d.desen}  (${m("onay.sorulur", "sorulduğu oturum: {kim}", { kim: kim(d) })})`).join("\n")
  : "  " + m("onay.bos", "(liste boş: hiçbir komut sorulmuyor)"));

const i = process.argv.indexOf("--cikar");
if (i < 0) {
  bitir(m("onay.baslik", "Onay listesi (her seferinde kullanıcıya sorulan komutlar):") + "\n" + liste(desenler) + "\n\n" +
    m("onay.kullanim", "Bir maddeyi çıkarmak için KULLANICI çalıştırır: node .claude/teke/araclar/onay.js --cikar <numara>"));
}
const no = Number(process.argv[i + 1]);
if (!Number.isInteger(no) || no < 1 || no > desenler.length) {
  bitir(m("onay.gecersiz", "Madde çıkarılmadı: --cikar sözünden sonra listedeki bir numara yazılır (1 - {n}).", { n: desenler.length }) + "\n" + liste(desenler), 2);
}
const [cikan] = desenler.splice(no - 1, 1);
ayar.onay = { ...(ayar.onay || {}), desenler };
fs.writeFileSync(yol, JSON.stringify(ayar, null, 2) + "\n");
bitir(m("onay.cikti", "Çıkarıldı: \"{ad}\". Bu komut artık sorulmaz. Kalan liste:", { ad: cikan.ad || cikan.desen }) + "\n" + liste(desenler));
