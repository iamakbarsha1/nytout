import type { VibeTag } from "../types/checkin";

export const VIBE_TAGS: { value: VibeTag; label: string; emoji: string }[] = [
  { value: "buzzing", label: "Buzzing", emoji: "fire" },
  { value: "chill", label: "Chill", emoji: "relieved" },
  { value: "empty", label: "Empty", emoji: "cricket" },
  { value: "crowded", label: "Crowded", emoji: "tada" },
  { value: "romantic", label: "Romantic", emoji: "sparkles" },
];
