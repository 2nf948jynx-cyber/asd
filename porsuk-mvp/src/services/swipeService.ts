import { Match, SwipeDecision, UserProfile } from "@/types/models";
import { useMatchStore } from "@/state/matchStore";

const likedUsers = new Set<string>();

export function swipeUser(userId: string, decision: SwipeDecision) {
  if (decision === "like") {
    likedUsers.add(userId);
  }
}

export function createMatchIfMutual(candidate: UserProfile): boolean {
  const isMutual = likedUsers.has(candidate.id) && candidate.id !== "never-match";
  if (!isMutual) {
    return false;
  }

  const match: Match = {
    id: `m-${candidate.id}-${Date.now()}`,
    userId: candidate.id,
    name: candidate.name,
    lastMessage: "Selam, kahveye var misin?",
    matchedAt: new Date().toISOString()
  };
  useMatchStore.getState().addMatch(match);
  return true;
}
