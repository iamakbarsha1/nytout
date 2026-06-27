import type { Venue } from "./venue";

export interface NytEvent {
  id: string;
  venue_id: string | null;
  organizer_id: string;
  title: string;
  slug: string;
  description: string | null;
  category: EventCategory;
  cover_photo_url: string | null;
  photos: string[];
  starts_at: string;
  ends_at: string | null;
  location_name: string | null;
  location_address: string | null;
  latitude: number | null;
  longitude: number | null;
  city: string;
  is_free: boolean;
  price: number | null;
  max_capacity: number | null;
  spots_remaining: number | null;
  booking_url: string | null;
  booking_type: BookingType;
  interested_count: number;
  going_count: number;
  status: EventStatus;
  created_at: string;
  updated_at: string;
  venue?: Venue;
}

export type EventCategory =
  | "comedy"
  | "music"
  | "food_walk"
  | "workshop"
  | "cultural"
  | "art"
  | "sports_screening"
  | "meetup"
  | "night_ride";

export type EventStatus = "upcoming" | "ongoing" | "completed" | "cancelled";
export type BookingType = "external" | "in_app";
