export interface UserProfile {
  id: string;
  email: string;
  name: string;
  phone: string | null;
  avatar_url: string | null;
  bio: string | null;
  role: UserRole;
  preferred_areas: string[];
  food_preferences: string[];
  prayer_times: boolean;
  nearby_prayer_spaces: boolean;
  ramadan_mode: boolean;
  review_count: number;
  is_trusted_reviewer: boolean;
  city: string;
  created_at: string;
  updated_at: string;
}

export type UserRole = "user" | "venue_owner" | "admin";
