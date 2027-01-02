export interface Member {
  id: string;
  expires: number;
}
export type PhotoState = "private" | "pending" | "approved" | "rejected";
export interface Stamp {
  earnedAt: string;
  photoFile?: string;
  sharing?: PhotoState;
}
export interface Passport {
  generation: string;
  nickname: string;
  avatarId: string | null;
  stamps: Record<string, Stamp>;
  listenedStopIds: string[];
  visited: string[];
  explored: string[];
  attempts: number;
}
export interface Gallery {
  students: number;
  total: number;
  photos: string[];
}
export type LearningEvent = { story: string; id: string } & (
  | { kind: "open" | "arrival" | "simulation" | "start" }
  | { kind: "listen"; progress: number; elapsed: number }
  | { kind: "quiz"; answers: { question: string; option: number }[] }
);
