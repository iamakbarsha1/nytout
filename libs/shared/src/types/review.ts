import type { UserProfile } from "./user";

export interface Review {
  id: string;
  user_id: string;
  venue_id: string;
  rating: number;
  text: string | null;
  photos: string[];
  food_rating: number | null;
  ambiance_rating: number | null;
  service_rating: number | null;
  safety_rating: number | null;
  visit_type: VisitType | null;
  visited_at: string | null;
  helpful_count: number;
  owner_response: string | null;
  owner_responded_at: string | null;
  created_at: string;
  user?: UserProfile;
}

export type VisitType = "solo" | "couple" | "friends" | "family";
