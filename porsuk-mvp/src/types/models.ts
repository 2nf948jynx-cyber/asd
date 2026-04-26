export type University = string;

export type EskisehirZone = "Eskisehir";

export type SwipeDecision = "like" | "pass";

export type UserProfile = {
  id: string;
  name: string;
  age: number;
  university: University;
  photoUrl?: string;
  photos: string[];
  bio: string;
  interests: string[];
  prompts: { question: string; answer: string }[];
  status?: string;
  locationZone: EskisehirZone;
  hangoutSpot?: "porsuk" | "espark" | "barlar" | "cassaba";
};

export type Match = {
  id: string;
  userId: string;
  name: string;
  lastMessage?: string;
  matchedAt: string;
};

export type SubscriptionTier = "free" | "premium" | "premium_plus";
