import { create } from "zustand";
import { Match } from "@/types/models";

type ChatMessage = {
  id: string;
  matchId: string;
  from: "me" | "them";
  body: string;
  sentAt: string;
};

type MatchState = {
  matches: Match[];
  messagesByMatch: Record<string, ChatMessage[]>;
  addMatch: (match: Match) => void;
  sendMessage: (matchId: string, body: string) => void;
};

export const useMatchStore = create<MatchState>((set) => ({
  matches: [],
  messagesByMatch: {},
  addMatch: (match) =>
    set((state) => ({
      matches: state.matches.some((m) => m.userId === match.userId) ? state.matches : [match, ...state.matches]
    })),
  sendMessage: (matchId, body) =>
    set((state) => {
      const trimmed = body.trim();
      if (!trimmed) {
        return state;
      }
      const prev = state.messagesByMatch[matchId] ?? [];
      const nextMessage: ChatMessage = {
        id: `msg-${Date.now()}`,
        matchId,
        from: "me",
        body: trimmed,
        sentAt: new Date().toISOString()
      };
      return {
        messagesByMatch: {
          ...state.messagesByMatch,
          [matchId]: [...prev, nextMessage]
        },
        matches: state.matches.map((m) => (m.id === matchId ? { ...m, lastMessage: trimmed } : m))
      };
    })
}));
