import type { VenueCategory } from "../types/venue";
import type { EventCategory } from "../types/event";

export const VENUE_CATEGORIES: {
  value: VenueCategory;
  label: string;
  icon: string;
}[] = [
  { value: "restaurant", label: "Restaurants", icon: "UtensilsCrossed" },
  { value: "cafe", label: "Cafes", icon: "Coffee" },
  { value: "dessert", label: "Desserts", icon: "IceCreamCone" },
  { value: "street_food", label: "Street Food", icon: "Flame" },
  { value: "experience", label: "Experiences", icon: "Sparkles" },
  { value: "cultural_space", label: "Cultural", icon: "Palette" },
  { value: "shisha_lounge", label: "Shisha", icon: "Wind" },
  { value: "game_cafe", label: "Game Cafes", icon: "Gamepad2" },
  { value: "rooftop", label: "Rooftop", icon: "Building" },
];

export const CUISINES = [
  "Biryani",
  "Arabian",
  "Mughlai",
  "South Indian",
  "Chinese",
  "Desserts",
  "Street Food",
  "Cafe",
  "Shawarma",
  "Kebabs",
  "Seafood",
  "North Indian",
  "Continental",
  "Japanese",
  "Korean",
  "Thai",
] as const;

export const EVENT_CATEGORIES: {
  value: EventCategory;
  label: string;
  icon: string;
}[] = [
  { value: "comedy", label: "Comedy", icon: "Laugh" },
  { value: "music", label: "Music", icon: "Music" },
  { value: "food_walk", label: "Food Walk", icon: "Footprints" },
  { value: "workshop", label: "Workshop", icon: "Hammer" },
  { value: "cultural", label: "Cultural", icon: "Globe" },
  { value: "art", label: "Art", icon: "Palette" },
  { value: "sports_screening", label: "Sports", icon: "Trophy" },
  { value: "meetup", label: "Meetup", icon: "Users" },
  { value: "night_ride", label: "Night Ride", icon: "Car" },
];
