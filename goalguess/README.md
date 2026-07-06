# GoalGuess — Kurulum Rehberi

Bu klasör, GoalGuess oyununun tam proje halidir. Siteyi yayına almak için
kod yazmana gerek yok — aşağıdaki adımları takip et.

## Adım 1: GitHub'a yükle (5 dakika)

1. github.com adresine git, ücretsiz hesap aç (varsa giriş yap)
2. Sağ üstte **+** → **New repository**
3. İsim: `goalguess` → **Create repository**
4. Açılan sayfada **"uploading an existing file"** linkine tıkla
5. Bu klasördeki TÜM dosyaları sürükle-bırak ile yükle
   (`node_modules` ve `dist` klasörleri zip'te yok, sorun değil)
6. **Commit changes** butonuna bas

## Adım 2: Vercel'e bağla (5 dakika)

1. vercel.com adresine git → **Sign up** → **Continue with GitHub** seç
2. **Add New → Project** → `goalguess` deposunu seç → **Import**
3. Hiçbir ayarı değiştirme → **Deploy** butonuna bas
4. 1-2 dakika içinde siten hazır: `goalguess-xxx.vercel.app` gibi bir link verecek

Bu link artık canlı — TikTok bio'na koyabilirsin.

## Adım 3 (isteğe bağlı): Kendi domainin

1. Namecheap veya Cloudflare'den domain al (~$10/yıl)
2. Vercel → proje → **Settings → Domains** → domainini ekle
3. Vercel sana 2 DNS kaydı gösterecek, bunları domain aldığın sitede gir

## Güncelleme nasıl yapılır?

Claude'dan yeni kod aldığında: GitHub'da ilgili dosyaya gir → kalem
ikonuna bas → içeriği yapıştır → Commit. Vercel otomatik olarak yeni
versiyonu yayınlar.

## Bilgisayarında çalıştırmak istersen (opsiyonel)

Node.js kurulu olmalı (nodejs.org):

```
npm install
npm run dev
```
