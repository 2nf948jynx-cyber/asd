# Porsuk MVP Mimarisi

## Moduller

- `Auth`: Kullanici kayit/giris + universite dogrulama bayragi
- `Discovery`: Swipe akisi + bolge filtreleme
- `Matching`: Karsilikli like oldugunda match olusturma
- `Chat`: Match bazli ozel mesajlasma
- `Presence`: Eskişehir odakli anlik durum metni
- `Monetization`: RevenueCat uzerinden plan yonetimi

## Planlar

- `free`: Gunluk sınırlı swipe + reklamli deneyim
- `premium` (50 TL): Sinirsiz swipe + seni begenenler
- `premium_plus` (100 TL): Reklamsiz + haftalik boost + kupon sekmesi

## Backend Secimi

- Varsayilan: `Supabase` (`src/config/backend.ts`)
- Alternatif: `Firebase` adapter'i (ayni interface'i implement eden servis)

## Guvenlik ve Kalite

- Yas limiti: 18+
- Icerik raporlama/engelleme endpointleri
- Rate limiting (swipe/chat flood kontrolu)
- Moderasyon kuyrugu

## MVP Sonrasi

- University email ile dogrulama
- Konum/bolge otomatik onerileri
- Kafe kupon entegrasyonu (partner paneli)
