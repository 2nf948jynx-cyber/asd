import { UserProfile } from "@/types/models";

export const mockCandidates: UserProfile[] = [
  {
    id: "u1",
    name: "Ece",
    age: 21,
    university: "Anadolu",
    photos: [
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1200",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1200"
    ],
    bio: "Iletisim tasarimi ogrencisi. Canli muzik ve kahve sever.",
    interests: ["Canli Muzik", "Kafe Kesfi", "Fotograf"],
    prompts: [{ question: "Ilk bulusma fikrim", answer: "Porsuk kenarinda kahve + yuruyus" }],
    status: "Bugun Porsuk kenarindayim",
    locationZone: "Eskisehir",
    hangoutSpot: "porsuk"
  },
  {
    id: "u2",
    name: "Mert",
    age: 23,
    university: "ESTU",
    photos: [
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=1200",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=1200"
    ],
    bio: "Ucak muhendisligi ogrencisi. Fotografi seviyorum.",
    interests: ["Fotograf", "Bisiklet", "Film"],
    prompts: [{ question: "Beni etkileyen sey", answer: "Mizah duygusu ve enerjik sohbet" }],
    status: "Doktorlar Caddesi'nde kahve iciyorum",
    locationZone: "Eskisehir",
    hangoutSpot: "espark"
  },
  {
    id: "u3",
    name: "Sude",
    age: 20,
    university: "Osmangazi",
    photos: [
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=1200",
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1200"
    ],
    bio: "Tip ogrencisi. Hafta sonu Adalar yuruyusleri vazgecilmezim.",
    interests: ["Pilates", "Kitap", "Yuruyus"],
    prompts: [{ question: "Pazar gunu rutini", answer: "Erken kahvalti ve Adalar turu" }],
    status: "Tepebasi'nda ders arasi",
    locationZone: "Eskisehir",
    hangoutSpot: "barlar"
  }
];
