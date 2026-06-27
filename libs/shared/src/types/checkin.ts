import type { UserProfile } from "./user";
import type { Venue } from "./venue";

export interface Checkin {
  id: string;
  user_id: string;
  venue_id: string;
  vibe_tag: VibeTag | null;
  note: string | null;
  photo_url: string | null;
  created_at: string;
  user?: UserProfile;
  venue?: Venue;
}

export type VibeTag = "buzzing" | "chill" | "empty" | "crowded" | "romantic";

export type CrowdDensity = "empty" | "low" | "moderate" | "buzzing" | "packed";

export interface CrowdSnapshot {
  id: string;
  venue_id: string;
  density: CrowdDensity;
  checkin_count: number;
  computed_at: string;
}
