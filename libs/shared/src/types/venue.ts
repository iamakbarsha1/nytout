export interface Venue {
  id: string;
  owner_id: string | null;
  name: string;
  slug: string;
  description: string | null;
  category: VenueCategory;
  cuisine_tags: string[];
  city: string;
  area: string;
  address: string;
  latitude: number;
  longitude: number;
  phone: string | null;
  whatsapp: string | null;
  website: string | null;
  operating_hours: OperatingHours;
  price_range: 1 | 2 | 3;
  is_clean_kitchen_verified: boolean;
  is_family_friendly: boolean;
  is_women_safe: boolean;
  is_late_night_verified: boolean;
  is_community_favorite: boolean;
  verified_at: string | null;
  avg_rating: number;
  review_count: number;
  bookmark_count: number;
  checkin_count: number;
  cover_photo_url: string | null;
  photos: string[];
  menu_pdf_url: string | null;
  status: VenueStatus;
  is_featured: boolean;
  google_place_id: string | null;
  distance_km?: number;
  is_open_now?: boolean;
  closing_in_minutes?: number | null;
  created_at: string;
  updated_at: string;
}

export type VenueCategory =
  | "restaurant"
  | "cafe"
  | "dessert"
  | "street_food"
  | "experience"
  | "cultural_space"
  | "shisha_lounge"
  | "game_cafe"
  | "rooftop";

export type VenueStatus = "active" | "pending" | "inactive";

export interface OperatingHours {
  mon?: DayHours;
  tue?: DayHours;
  wed?: DayHours;
  thu?: DayHours;
  fri?: DayHours;
  sat?: DayHours;
  sun?: DayHours;
}

export interface DayHours {
  open: string;
  close: string;
}
