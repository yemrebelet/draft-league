# Draft Ligi

Süper Lig oyuncularıyla draft + lig oyunu. Tarayıcıda çalışır, 2-10 takım.

## Kendi bilgisayarında aç
1. [Node.js](https://nodejs.org) kur (18 veya üstü).
2. Windows: `baslat.bat` dosyasına çift tıkla. Mac/Linux: bu klasörde `node server.mjs` yaz.
3. Tarayıcıda `http://localhost:3000` açılır. Aynı Wi-Fi'daki arkadaşların, siyah pencerede yazan adresten girer.

## İnternetten arkadaşlarla oynamak (Render)
1. Bu klasörün içindekileri bir GitHub deposuna yükle.
2. render.com'da hesap aç, New > Blueprint seç ve depoyu bağla. Ayarlar `render.yaml` içinde hazır.
3. Verilen adresi aç, Oda kur, davet linkini kopyala ve gönder. Arkadaşların hesap açmaz.

Node.js çalıştıran başka bir servis de olur. Başlatma komutu: `node server.mjs`. Odalar sunucunun belleğinde tutulur; sunucu kapanır veya yeniden başlarsa süren ligler silinir.

## Oyuncuları değiştirmek
`src/players.js` içinde her satır bir oyuncudur: `Ad|Mevki|Genel güç|hız,şut,pas,dribling,defans,fizik`. Son bölüm isteğe bağlıdır. İkinci ve üçüncü mevkiler aynı dosyadaki `ALT` listesinde, tek tek özellik düzeltmeleri `BONUS` listesinde. Genel güç oyunda gösterilmez, yalnızca fiyatı ve simülasyonu etkiler. Değişiklikten sonra:

    npm install
    npm run build

## Dosyalar
- `src/engine.js`: oda, draft, fikstür, canlı lig
- `src/yayin.js`: maçı 90 saniyelik kesintisiz yayına çevirir (hızlı akış, pozisyonda gerçek hız)
- `src/sim.js`: maç simülasyonu (22 oyuncu, pas, koşu, pres, blok, duran top)
- `src/players.js`: oyuncu verisi
- `src/client/`: arayüz ve 2D saha (`pitch.js`)
- `src/server.js`: online odalar

Yazı tipi Sofia Sans (OFL). Oyuncu puanları bu oyun için verildi; kulüpler, oyuncular ve ligle resmi bir bağlantı yok.
