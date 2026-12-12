---
name: is-kapat
description: Kod ya da tasarım oturumundan rapor gelen bir işi orkestratörün kapatması. Doğrular, bağımsız göze baktırır, kayıtları yazar, ders taraması ve bakımı koşar, kullanıcıya kısa özet verir. Bir işin raporu geldiğinde kullan. Argüman işin adı.
argument-hint: <iş adı>
---

İş: $ARGUMENTS

Projenin `CLAUDE.md`'si iş kapanışına adım ekliyorsa (iş panosu kartı, kalite kapısı, yayın sonrası kontrol gibi) onlar da bu kapanışın parçasıdır; aşağıdakilerle birlikte uygula.

1. **Raporu oku:** iş tarifinin sonundaki "## Rapor". İlk satırdaki skill listesi tarifle uyuşuyor mu, hedef küçülmüş mü bak. `COMPACT GEREK` yazıyorsa önce o oturumun doluluğunu ölç (kullanıcı çoktan compact etmiş olabilir); hâlâ eşiğin üstündeyse kullanıcıya ilk satırda söyle (kural §5).
2. **Kendi gözünle doğrula.** Rapor kanıt değildir.
   - Kod: farka bak (`git diff`, `git log`), testi ya da uygulamayı kendin çalıştır ya da çıktısını gör. Kullanıcının göreceği bir şey değiştiyse çalışırken gör.
   - Tasarım: çıktıyı aç ve bak. Çıktı yayımlanmış bir sayfa ya da tuvalse yayımlanmış hâline de bak (tarayıcıda aç); açamıyorsan bunu kullanıcıya söyle. "Kullanıcının sözü" ve "ölçü alınacak örnek" ile yan yana koy; tarifte kabul listesi ve korunacaklar varsa çıktıyı onlarla madde madde karşılaştır.
3. **Bağımsız göz; büyüklüğü işe göre.** Ultracode açık olsa da ölçü budur.
   - **Küçük ve sınırı belli iş** (bir şeyi kaldıran, birkaç satır değiştiren, yalnız belge): 2. adım yeter, yardımcı çağırma.
   - **Olağan iş:** tek bağımsız yardımcı. Kod: değişen dosyalarla `hata-avcisi`; davranış değiştiren işte `test-korlugu` da. Tasarım: `elestirmen`; ilk turda açıları tek çağrıda birleştirebilir ya da en çok üç çağrıya bölebilirsin (kullanıcının sözüne ve ölçü örneğe uygunluk · okunurluk ve küçük ekran · özgünlük ve his · uygulanabilirlik); düzeltme turunun kapanışına tek çağrı, yalnız değişen karelere. Çıktıda kullanıcının okuyacağı metin varsa (düğme, kart, karakter sözü, açıklama) dil açısından da baktır: doğallık, hedef kitleye uygunluk, bilginin doğruluğu, tekrar, fazlalık.
   - `elestirmen`e seçenekleri kimin ürettiğini söyleme; iş tarifinin yolunu ve çıktının yerini (dosya yolu, sayfa bağlantısı, varsa ekran görüntüleri) ver; kaynak koda değil görüntüye bakarak puanlamasını iste. Kabul listesi varsa onu da ver.
   - **Büyük dönemeç** (yayın öncesi, bir bölümün sonu, yeni büyük özellik): alan başına ayrı `hata-avcisi`, `test-korlugu`, ve yüksek önemli bulguların `supheci` ile toplu doğrulanması. Bunu başlatmadan önce önerini yaz.
   - İnceleyen yardımcı kodu geçici değiştirecekse (bozma denemesi) kod oturumu boştayken çalıştır ya da ona önceden tek satır haber ver.
   - **Bulgular:** yüksek ve orta önemli bulgu bu işte kapanır: aynı oturuma `EK:` ile düzelttir; düzeltmeyi kısaca doğrula, incelemeyi baştan kurma. Düşük bulgu sıradaki işe eklenmez: `docs/BIRIKEN-BULGULAR.md` dosyasına iş adı ve tarih başlığıyla yazılır (dosya yoksa aç, durum belgesindeki haritaya ekle), toplu çözülür.
4. **Bekleyen işe bak.** `DEVAM.md`'de "bekliyor: …" yazan işlerin beklediği şey bu raporla (ya da daha önce) geldi mi? Geldiyse o işi bu turda gönder (`devir`); öteki oturumun hâlâ çalışıyor olması ya da bu işin düzeltme turuna dönmesi engel değildir. Bu adım iş kapanmasa da atlanmaz.
5. **Kayıt.**
   - `DEVAM.md`: "şu an / sıradaki", bekleyenler ve sonraya bırakılanlar güncel hâle gelsin (üzerine yaz). Bekletilen iş neyi beklediğiyle yazılır.
   - Bekleyenler: bu iş sırasında biriktirdiğin soruları, karşılık görmemiş önerilerini ve kullanıcının yapacağı denemeyi listeye yaz; cevaplanmış olanı çıkar. Konuşmada "sonra sorarım" dediğin her şey ya listede ya da sorulmuş olmalı. Soru sormadan kendi doldurduğun ayrıntı listeye yazılmaz; 9. adımdaki özette bir kez söylenir.
   - İş tarifinin en sonuna tek satır: `KAPANDI: <tarih> — <kabul | düzeltmeyle kabul | ret>`.
   - Yeni karar çıktıysa karar defterine.
6. **Ders taraması:** `node .claude/teke/araclar/ders-tara.js` çıktısındaki kullanıcı mesajlarını oku. Düzeltme, itiraz, tekrarlanan istek ve "öyle demedim" türünden olanlar ders adayıdır. Ders defterinde olmayanları yaz (tek cümle kural, tek cümle neden); aynı kökten ders varsa yenisini açma, eskisini genişlet. Her dersi uygulanacağı yere de yaz: iş yapan oturumun her işte uyacağı şey `CLAUDE.md`'deki "İş yapan oturumlar için" başlığına, senin davranışın ilgili başlığa. İşin raporundaki ders adaylarına da bak. Sonra `node .claude/teke/araclar/ders-tara.js --isaretle`.
7. **Bakım:** `node .claude/teke/araclar/bakim.js`. Kapanmış iş tariflerini arşive taşımak için `--arsivle`; bir belgenin eskiyen bölümünü taşımak için `--tasi` (önce `--prova` ile neyin taşınacağına bak). Bildirdiği şişkin ya da bayat kayıt varsa şimdi düzelt; büyükse sıradaki işlere yaz.
8. **Commit:** yalnız kendi değiştirdiğin kayıt dosyalarını adıyla ekleyip commit et (`git add -A` kullanma: başka oturumun yarım işi olabilir).
9. **Kullanıcıya özet** (kısa): ne oldu, nasıl görebilir, sırada ne var. Bu işte soru sormadan kendi verdiğin küçük kararları tek satırlık maddelerle bir kez say ("itirazın olursa değişir"). Sonra bekleyenler listesi, iki grupta: işi durduranlar (cevap gelmeden başlamayacak iş) ve durdurmayanlar (hangi varsayımla sürdüğünle). Liste boşsa bunu tek cümleyle söyle. Karar ya da ders yazdıysan "Kaydedildi: …" satırı.
