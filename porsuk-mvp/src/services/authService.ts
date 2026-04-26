import { UserProfile } from "@/types/models";
import { useCurrentUserStore } from "@/state/userStore";

type RegisterPayload = {
  name: string;
  age: number;
  university?: UserProfile["university"];
  photoUrls: string[];
  bio: string;
  interests: string[];
  promptAnswer: string;
};

export async function registerUser(payload: RegisterPayload) {
  const user: UserProfile = {
    id: `self-${Date.now()}`,
    name: payload.name,
    age: payload.age,
    university: payload.university?.trim() || "Eskisehir",
    photoUrl: payload.photoUrls[0],
    photos: payload.photoUrls,
    bio: payload.bio,
    interests: payload.interests,
    prompts: [
      {
        question: "Hafta sonu beni burada bulursun",
        answer: payload.promptAnswer
      }
    ],
    status: "Bugun Porsuk kenarindayim",
    locationZone: "Eskisehir"
  };
  useCurrentUserStore.getState().setCurrentUser(user);
  return user;
}
