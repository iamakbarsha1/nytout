import type { UserProfile } from "./user";

export interface NightRoute {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  city: string;
  area: string;
  distance_km: number;
  estimated_minutes: number;
  road_quality: 1 | 2 | 3 | 4 | 5;
  traffic_density: TrafficDensity;
  route_type: RouteType;
  vehicle_types: VehicleType[];
  waypoints: RouteWaypoint[];
  photo_spots: PhotoSpot[];
  pit_stop_venue_ids: string[];
  cover_photo_url: string | null;
  photos: string[];
  avg_rating: number;
  review_count: number;
  created_at: string;
}

export interface RideEvent {
  id: string;
  route_id: string;
  organizer_id: string;
  title: string;
  starts_at: string;
  meeting_point: string;
  meeting_lat: number;
  meeting_lng: number;
  max_riders: number | null;
  spots_remaining: number | null;
  vehicle_type: VehicleType;
  rsvp_count: number;
  status: RideEventStatus;
  created_at: string;
  route?: NightRoute;
  organizer?: UserProfile;
}

export interface RouteWaypoint {
  latitude: number;
  longitude: number;
  label?: string;
}

export interface PhotoSpot {
  latitude: number;
  longitude: number;
  name: string;
  description?: string;
  photo_url?: string;
}

export type TrafficDensity = "empty" | "light" | "moderate";
export type RouteType = "scenic" | "highway" | "coastal" | "city";
export type VehicleType = "car" | "bike" | "any";
export type RideEventStatus = "upcoming" | "ongoing" | "completed" | "cancelled";
