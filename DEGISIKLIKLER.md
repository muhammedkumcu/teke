# Değişiklikler

## 2.4.0 — uzun kullanımdan çıkan dersler
Kit bir projede haftalarca, yüzlerce işte kullanıldı; takılan yerler ölçüldü ve düzeltildi. Yeni beceri ya da betik yok; var olanlar değişti.
- **Dersler açılışta eksik yükleniyordu.** Ders dosyası uzayınca açılış özeti baştan ve sondan dokuzar ders alıyor, ortadakiler hiç yüklenmiyordu; yinelenen hatalar o derslerdendi. Artık bütün derslerin başı yüklenir, dosya uzadıkça her dersten alınan parça kısalır. Başları da sığmayacak kadar uzun dosyada en yeni dersler alınır; yeni dersin başa mı sona mı eklendiği tarihlerden anlaşılır.
- **Dersin yeri.** İş kapanışında ders, uygulanacağı yere de yazılır: iş yapan oturumun her işte uyacağı kural proje yasasındaki "İş yapan oturumlar için" başlığına girer (yasa şablonuna eklendi).
- **Compact istemeden önce ölçüm.** Compact ve clear kullanıcıda kalır. Orkestratör başka bir oturum için compact istemeden ve isteğini yinelemeden önce o oturumun doluluğunu ölçer; yer çoktan açılmışsa istemez. Kendi oturumu için istediği compact yapılana kadar yanıtının ilk satırında durur. Çalışan oturuma ayrı bir iş kuyruklanmaz. Kullanıcının `/clear` ile temizlediği oturum rolünü ve notunu sıradaki devir mesajında alır.
- **Boş bildirimler.** İş tarifinin sabit bölümü: işi yapan oturum uzun bir koşuyu beklerken turunu bitirmez. Orkestratör kullanıcıya üç durumda yazar: ondan bir şey gerekiyor, iş kapandı, iş durdu.
- **İnceleme ve sınama işe göre.** Kapanışta üç kademe: küçük işte orkestratör kendisi bakar, olağan işte tek yardımcı, büyük dönemeçte çok açılı inceleme. İş tarifine dar sınama satırı girdi. Düşük bulgular `docs/BIRIKEN-BULGULAR.md` listesinde birikir; liste kabarınca bakım betiği haber verir.
- **Bekleyenler listesi.** Yalnız cevabı beklenen şeyleri tutar; orkestratörün sormadan doldurduğu ayrıntı iş kapanışında bir kez söylenir. On beş maddeyi geçen listeyi bakım betiği bildirir.
- **Geçici yan oturum.** Yalnız birbirinden bağımsız iki iş varken ve kalıcı oturumu beklemek boşa zamansa; iş tarifinde "Yan yana çalışma" bölümü, nöbet aracında `--oturum` seçeneği.
- **Karar ve yorum turu.** Çok kareli turda seçim ve yorum kutusu olan, özet veren sayfa; yalnız karar bekleyenler gösterilir. Düzeltme turunun tarifi önceki turda söylenenleri ve korunacak öğeleri taşır.
- **Söz denetimi** soru kartına verilen cevabı da kullanıcının sözü sayar; kaynak parantezinde dosyadan sonra açıklama yazılabilir.
- **Sessizlik nöbeti** yalnız kendi işinin adını taşıyan rapor mesajında biter; önceki işin gecikmiş raporu yeni işin nöbetini bitirmez.
- **Rol aracı** listesinde her oturumun doluluğunu da yazar; boşta duran oturum buradan ölçülür.
- Güncelleme iş tarifi şablonunu ve kural dosyasını yeniler; proje belgelerine dokunmaz. Projenin kendi yasasında bu maddelerden farklı bir ölçü yazıyorsa o geçerlidir.

## 2.3.3 — güncelleme komutu ve ders dosyası uyarısı
- **Güncellemeyi gerekirse kullanıcı çalıştırır.** Güncelleme, oturumu denetleyen betikleri değiştirdiği için uygulama orkestratörün kurucu komutunu reddedebilir. Kural ve kurulum belgesi artık bunu söylüyor: orkestratör dolanmaz, neyin değiştiğini söyleyip komutu kullanıcıya verir, sonra sonucu doğrular.
- **Ders dosyası uyarısı.** Bakım betiği ders dosyasını 40 KB'de "arşive taşı" diye bildiriyordu. Açılışta her bölümün yalnız son dersleri yüklendiği için dosyanın boyutu yük değildir: eşik 120 KB oldu ve mesaj değerli dersin silinmemesini söylüyor.

## 2.3.2 — ilk süren proje kurulumundan çıkan dersler
Küçük bir sürüm: süren bir projeye yapılan ilk gerçek kurulumda takılan yerler ve işe yarayan yöntem kurulum belgesine işlendi.
- **Onay aracı (`onay.js`).** Onay listesini numaralarıyla gösterir. Listeden madde çıkarmak bir sınırı kaldırmaktır; bunu oturum yapmaz, komutu kullanıcıya verir, kullanıcı çalıştırır (`--cikar <numara>`). Madde eklemek ve desen daraltmak eskisi gibi orkestratörün işidir.
- **Kurulum belgesi, 5. bölüm.** Kurmadan önce uyum tablosu çıkarılır. Projenin kitte karşılığı olmayan düzenekleri (iş panosu, kalite kapıları gibi) yerinde kalır ve kitin adımlarına bağlanır. İkisinin de yaptığı işte tek düzenek kalır: elle yapılanın yerine kitin betiği geçer; projenin daha kapsamlı, ölçülmüş ya da kullanıcının bilerek kurduğu düzeneği yerinde kalır. Sonuç tek düzendir. `is-kapat` ve `devir` becerileri projenin `CLAUDE.md`'de yazdığı ek adımları da uygular. Var olan oturumlara rol satırıyla başlayan bir tanışma mesajı gönderilir ve cevabı doğrulanır. Kit kurulmadan önce açılmış oturumlar için uygulamanın yeniden açılması istenir. Ayrı çalışma ağacındaki oturum için üç kural yazıldı. Geçici klasörde duran kayıtlar önce kalıcı yere kopyalanır. Son adım pilot iştir.
- **Kurulum belgesi, 6. bölüm.** Süren projede kullanıcıya önce ve sonra tablosu, neye dokunulduğu ve hiçbir belgenin silinmediği sorulmadan söylenir.
- **Rapor şablonu.** İşi yapan oturum raporuna "kayıt için" satırı yazar: durum belgesinde değişecek sayı ya da sürüm ve varsa ders adayı. Ders taraması yalnız kullanıcının mesajlarına baktığı için oturumun kendi öğrendiği kayboluyordu.

## 2.3.1 — süren projeye kurulum
Uzun süredir süren, açık oturumları olan projelere kurulumda ortaya çıkan açıkları kapatır.
- **Rol kayıtla belirlenir.** Kit kurulmadan önce açılmış oturumun ilk mesajı görülemiyorsa rol tahmin edilip kalıcı yazılmaz: oturuma rolünün kayıtlı olmadığı ve hangi komutla kaydedeceği söylenir. Yeni araç `rol.js` oturumları listeler ve rol yazar. İlk mesajı başka oturumdan gelen oturum kod oturumu sayılır; ilk satırı `ROL:` olan mesaj yanlış çıkarılmış rolü düzeltir. Öteki oturumdan gelen rapor da, kullanıcının orkestratöre yazdığı mesajda geçen `DEVİR:` ve `ROL:` satırları da orkestratörün rolünü değiştirmez.
- **Onay listesi.** Yayın desenleri alt klasörden (`pnpm -C … deploy`), `pages` ile ve `npx wrangler@…` ile yapılan yayını yakalar; deneme yayını (`--dry-run`) sorulmaz. Yeni varsayılan madde: canlı ortam ayarı (`wrangler secret put`, rollback). Güncellemede kitin eski varsayılanıyla duran desenler yenilenir, kullanıcının yazdığı desen kalır.
- **Kimde çalışır.** Her desene `"kimde": "kod"` yazılabilir: onay kartı o oturumda açılır, ötekinde komut reddedilir. Yayını kod oturumunun yaptığı projeler için.
- **Yanlış retler.** Commit mesajının gövdesinde (heredoc, here-string) geçen `git push` ya da yayın sözü komut sayılmaz; başka komuta verilen gövde eskisi gibi denetlenir. `eval` ve `Invoke-Expression` ile tırnak içinde verilen komut da denetlenir. Ortak yazar denetimi yalnız gerçek `Co-Authored-By: Ad <adres>` satırını reddeder.
- **Sağlık kontrolü,** içinde yayın komutu çalıştıran ama onay listesinin yakalamadığı `package.json` betiklerini bildirir; kurucu bunu kurulum çıktısında gösterir.
- **Bayat durum belgesi.** Açılış özeti, durum belgesi son güncellendikten sonra kaç gün geçtiğini ve kaç commit atıldığını söyler.
- **Dersler bölüm bölüm yüklenir.** Uzun ve bölümlü ders dosyasında her bölümün son dersleri alınır; önceden yalnız dosyanın başı ve sonu yükleniyordu.
- **Söz denetimi** oturum kaydını sondan başa okur ve alıntılar bulununca durur; yüzlerce MB'lik kayıtta da çalışır. Süre yetmezse sessizce atlamaz, haber verir.
- Kod ve tasarım oturumuna giden rol satırı yumuşadı: kayıt belgelerini orkestratör yazar, proje yasası bir belgeyi o oturuma yazdırıyorsa o geçerlidir.
- Kural dosyası yardımcıların bağlamına da girdiği için başına yardımcılara yönelik bir satır eklendi.
- `KURULUM.md` 5. bölüm yeniden yazıldı: süren projede kurucudan önce ve hemen sonra yapılacaklar.

## 2.3.0 — ilk açık sürüm
- Düzen: bir orkestratör, bir kalıcı kod oturumu, bir kalıcı tasarım oturumu. Orkestratör üretmez; işler aynı oturumlara mesajla gider.
- Sorusuz kurulum; aynı komut kurar ve günceller. Kurucu kendi işini kendi kontrol eder.
- Tek kural dosyası, üç beceri (`devir`, `is-kapat`, `compact-hazirlik`), beş yardımcı.
- Betikler: oturum açılışında ve compact sonrasında kaldığı yeri ve dersleri yükleme · bağlam doluluğunu oturum kaydından ölçme · iş tarifinde kullanıcının sözünü doğrulama · yardımcı modeli denetimi (iş akışlarında her çağrı ayrı; adıyla çağrılan rol tanımının modeli sayılır) · onay listesi · sessizlik nöbeti (13 dakika) · ders taraması · belge bakımı.
- Eforu her işte orkestratör seçer ve planda söyler; ayardaki değer yalnız açılış değeridir. Ultracode açıkken iş akışı sorulmadan kurulur.
- Bekletilen iş neyi beklediğiyle yazılır ve her rapor gelişinde bakılır.
- Kullanıcıdan beklenen her şey (soru, karar, onay, deneme) `DEVAM.md`'nin "Bekleyenler" bölümünde tek listede durur. İşi durduran hemen sorulur, durdurmayan iş kapanışında toplu sorulur. Kullanıcı "devam" dediğinde liste betikle hatırlatılır.
- Compact isterken, önceki işi kapanmış ve sıradaki işi ilgisiz olan oturum için `/clear` seçeneği de söylenir; karar kullanıcınındır.
- İki dil: Türkçe ve İngilizce. Betikler ortaktır; kural, beceriler, yardımcılar ve şablonlar `kit/dil/<dil>/` altındadır; betik metinlerinin Türkçesi betiklerin içinde, İngilizcesi `kit/dil/en/dil.json` dosyasındadır. Dil ilk kurulumda seçilir (`--dil`), ayarda saklanır, sonradan değiştirilebilir. İngilizce kurulum `SETUP.md` ile yapılır.
- Kit kaynağının bilgisayardaki yolu depoya girmeyen `yerel.json` dosyasında durur; kişisel varsayılanlar `kit/ayarlar/kisisel.json` ile verilir. "Teke'yi güncelle" demek yeter.
- Yardımcıda yasak model listesi varsayılanda boş, commit'te ortak yazar yasağı kapalıdır; ikisi de ayardan değişir.

Önceki sürümler (1.0.0 – 2.2.0) yalnız geliştirme sürecinde kullanıldı. O sürümlerle kurulu proje güncellemede kendiliğinden taşınır: eski `.claude/orkestra/` klasörü `.claude/teke/` olur, ayarlar ve oturum kimlikleri korunur.
