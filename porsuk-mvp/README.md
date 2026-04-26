# Porsuk MVP

Eskisehir universite ogrencilerine odakli hiper-yerel dating uygulamasi MVP iskeleti.

## Neler Var?

- Expo + TypeScript tabanli mobil uygulama iskeleti
- Modern mavi-koyu tema + turuncu vurgu
- Kayit akisi (isim, yas, fotograf URL, universite)
- Kayit akisi (isim, yas, universite, bio, ilgi alanlari, prompt cevabi)
- Galeriden fotograf secme (2 foto)
- Swipe kartlari (like/pass)
- Premium tasarimli kesfet karti (foto, badge, ilgi alanlari, prompt)
- V2 tasarim dili: gradient arka plan + glass card UI + tutarli buton sistemi
- Begenenler ekrani (free/premium gorunum farki)
- Match popup + basit sohbet ekrani
- Eskişehir anlik durum guncelleme ekrani
- Profil duzenleme ekrani (bio, durum, ilgi alanlari)
- Bolge bazli filtre (Adalar, Barlar Sokagi, Tepebasi, Doktorlar Caddesi)
- Premium / Premium+ ekrani (RevenueCat entegrasyon noktasi)
- Supabase/Firebase secimine uygun backend soyutlamasi

## Kurulum

1. Bagimliliklari yukle:

   ```bash
   npm install
   npx expo install react-native-web react-dom expo-image-picker
   ```

2. Ortam degiskenlerini tanimla:

   ```bash
   cp .env.example .env
   ```

3. Uygulamayi calistir:

   ```bash
   npm run start
   ```

## Klasor Yapisi

- `app/`: Ekran rotalari (splash, register, tabs, chat)
- `src/theme/`: Renk paleti ve tema provider
- `src/types/`: Domain modelleri
- `src/services/`: Auth, swipe/match ve subscription servisleri
- `src/state/`: Zustand store'lari
- `src/config/`: Supabase/Firebase secim katmani
- `src/data/`: MVP icin mock veriler

## Sonraki Adimlar

- `src/config/backend.ts` icinde `mode` degisimi ile Firebase adapter eklemek
- RevenueCat SDK'yi `src/services/subscriptionService.ts` icinde aktif etmek
- Supabase tablolarini olusturmak (`profiles`, `swipes`, `matches`, `messages`, `subscriptions`)
- Gercek zamanli chat icin Supabase Realtime veya Firebase Firestore baglantisi
- Moderasyon ve guvenlik: raporlama, engelleme, yas dogrulama
