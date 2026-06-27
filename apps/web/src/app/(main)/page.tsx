"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Flame,
  Zap,
  Car,
  Calendar,
  ChevronRight,
  MapPin,
} from "lucide-react";
import { CategoryScroller } from "@/components/shared/category-scroller";
import { VenueCard } from "@/components/venue/venue-card";
import { VENUE_CATEGORIES } from "@nytout/shared";
import type { Venue, VenueCategory } from "@nytout/shared";

// Mock data for initial UI — replaced by Supabase queries
const MOCK_VENUES: Venue[] = [
  {
    id: "1",
    owner_id: null,
    name: "Al-Taj Biryani House",
    slug: "al-taj-biryani-house-triplicane",
    description: "Legendary biryani spot in the heart of Triplicane. Open past midnight.",
    category: "restaurant",
    cuisine_tags: ["Biryani", "Mughlai"],
    area: "Triplicane",
    address: "Big Street, Triplicane, Chennai",
    latitude: 13.0569,
    longitude: 80.2797,
    phone: null,
    whatsapp: null,
    website: null,
    operating_hours: { mon: { open: "11:00", close: "01:00" }, tue: { open: "11:00", close: "01:00" }, wed: { open: "11:00", close: "01:00" }, thu: { open: "11:00", close: "01:00" }, fri: { open: "11:00", close: "02:00" }, sat: { open: "11:00", close: "02:00" }, sun: { open: "11:00", close: "01:00" } },
    price_range: 1,
    is_clean_kitchen_verified: true,
    is_family_friendly: true,
    is_women_safe: false,
    is_late_night_verified: true,
    is_community_favorite: true,
    verified_at: null,
    avg_rating: 4.6,
    review_count: 128,
    bookmark_count: 340,
    checkin_count: 89,
    cover_photo_url: null,
    photos: [],
    menu_pdf_url: null,
    status: "active",
    is_featured: true,
    google_place_id: null,
    is_open_now: true,
    closing_in_minutes: null,
    distance_km: 1.2,
    city: "chennai",
    created_at: "2026-06-01T00:00:00Z",
    updated_at: "2026-06-01T00:00:00Z",
  },
  {
    id: "2",
    owner_id: null,
    name: "Basha's Halwa & Sweets",
    slug: "bashas-halwa-royapettah",
    description: "Famous for ghee halwa and unique sweets. Late night dessert heaven.",
    category: "dessert",
    cuisine_tags: ["Desserts", "Street Food"],
    area: "Royapettah",
    address: "Royapettah High Road, Chennai",
    latitude: 13.0548,
    longitude: 80.2648,
    phone: null,
    whatsapp: null,
    website: null,
    operating_hours: { mon: { open: "09:00", close: "23:30" }, tue: { open: "09:00", close: "23:30" }, wed: { open: "09:00", close: "23:30" }, thu: { open: "09:00", close: "23:30" }, fri: { open: "09:00", close: "00:30" }, sat: { open: "09:00", close: "00:30" }, sun: { open: "09:00", close: "23:00" } },
    price_range: 1,
    is_clean_kitchen_verified: true,
    is_family_friendly: true,
    is_women_safe: true,
    is_late_night_verified: false,
    is_community_favorite: false,
    verified_at: null,
    avg_rating: 4.3,
    review_count: 67,
    bookmark_count: 190,
    checkin_count: 45,
    cover_photo_url: null,
    photos: [],
    menu_pdf_url: null,
    status: "active",
    is_featured: false,
    google_place_id: null,
    is_open_now: true,
    closing_in_minutes: 45,
    distance_km: 2.1,
    city: "chennai",
    created_at: "2026-06-01T00:00:00Z",
    updated_at: "2026-06-01T00:00:00Z",
  },
  {
    id: "3",
    owner_id: null,
    name: "Chai Kings — OMR",
    slug: "chai-kings-omr",
    description: "24/7 chai and snacks on the IT corridor. The midnight dev fuel stop.",
    category: "cafe",
    cuisine_tags: ["Cafe", "Street Food"],
    area: "OMR",
    address: "Sholinganallur Junction, OMR, Chennai",
    latitude: 12.9013,
    longitude: 80.2268,
    phone: null,
    whatsapp: null,
    website: null,
    operating_hours: { mon: { open: "00:00", close: "23:59" }, tue: { open: "00:00", close: "23:59" }, wed: { open: "00:00", close: "23:59" }, thu: { open: "00:00", close: "23:59" }, fri: { open: "00:00", close: "23:59" }, sat: { open: "00:00", close: "23:59" }, sun: { open: "00:00", close: "23:59" } },
    price_range: 1,
    is_clean_kitchen_verified: false,
    is_family_friendly: true,
    is_women_safe: false,
    is_late_night_verified: true,
    is_community_favorite: false,
    verified_at: null,
    avg_rating: 4.1,
    review_count: 42,
    bookmark_count: 120,
    checkin_count: 200,
    cover_photo_url: null,
    photos: [],
    menu_pdf_url: null,
    status: "active",
    is_featured: false,
    google_place_id: null,
    is_open_now: true,
    closing_in_minutes: null,
    distance_km: 8.5,
    city: "chennai",
    created_at: "2026-06-01T00:00:00Z",
    updated_at: "2026-06-01T00:00:00Z",
  },
];

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] =
    useState<VenueCategory | null>(null);

  return (
    <div className="mx-auto max-w-lg">
      {/* Hero section */}
      <section className="px-4 pt-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-4"
        >
          <h1 className="font-heading text-xl font-bold">
            Tonight&apos;s Vibe
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            What&apos;s happening in Chennai right now
          </p>
        </motion.div>
      </section>

      {/* Quick actions — Blinkit/Zepto style */}
      <section className="mt-4 px-4">
        <div className="grid grid-cols-4 gap-2">
          {[
            {
              icon: Zap,
              label: "Open Now",
              color: "from-emerald-500/20 to-emerald-600/20",
              iconColor: "text-emerald-400",
            },
            {
              icon: Flame,
              label: "Trending",
              color: "from-orange-500/20 to-red-500/20",
              iconColor: "text-orange-400",
            },
            {
              icon: Car,
              label: "Night Rides",
              color: "from-violet-500/20 to-purple-600/20",
              iconColor: "text-violet-400",
            },
            {
              icon: Calendar,
              label: "Events",
              color: "from-blue-500/20 to-cyan-500/20",
              iconColor: "text-blue-400",
            },
          ].map((action) => (
            <motion.button
              key={action.label}
              whileTap={{ scale: 0.92 }}
              className="flex flex-col items-center gap-1.5 rounded-2xl bg-secondary p-3 transition-colors hover:bg-accent"
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${action.color}`}
              >
                <action.icon
                  className={`h-5 w-5 ${action.iconColor}`}
                  strokeWidth={1.5}
                />
              </div>
              <span className="text-[10px] font-medium text-muted-foreground">
                {action.label}
              </span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Category scroller */}
      <section className="mt-5 px-4">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-sm font-semibold">Browse by Category</h2>
          <button className="flex items-center gap-0.5 text-xs text-primary">
            See all <ChevronRight className="h-3 w-3" />
          </button>
        </div>
        <CategoryScroller
          categories={VENUE_CATEGORIES}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />
      </section>

      {/* Trending tonight */}
      <section className="mt-5 px-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="font-heading text-sm font-semibold">
              Trending Tonight
            </h2>
            <span className="flex h-5 items-center rounded-full bg-primary/10 px-2 text-[10px] font-semibold text-primary">
              Live
            </span>
          </div>
          <button className="flex items-center gap-0.5 text-xs text-primary">
            View all <ChevronRight className="h-3 w-3" />
          </button>
        </div>

        <div className="mt-3 flex flex-col gap-3">
          {MOCK_VENUES.map((venue, i) => (
            <VenueCard key={venue.id} venue={venue} index={i} />
          ))}
        </div>
      </section>

      {/* Night rides teaser */}
      <section className="mt-6 px-4 pb-6">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="overflow-hidden rounded-2xl bg-gradient-to-br from-violet-500/10 via-purple-500/5 to-transparent p-4"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/20">
              <Car className="h-6 w-6 text-violet-400" strokeWidth={1.5} />
            </div>
            <div className="flex-1">
              <h3 className="font-heading text-sm font-bold">Night Rides</h3>
              <p className="text-xs text-muted-foreground">
                Cruise ECR at midnight. Empty roads, ocean breeze.
              </p>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </div>

          {/* Mini route cards */}
          <div className="no-scrollbar -mx-1 mt-3 flex gap-2 overflow-x-auto px-1">
            {[
              { name: "ECR Coastal", km: 45, min: 60, type: "coastal" },
              { name: "Marina Loop", km: 12, min: 25, type: "city" },
              { name: "OMR Sprint", km: 30, min: 35, type: "highway" },
            ].map((route) => (
              <div
                key={route.name}
                className="flex-shrink-0 rounded-xl bg-card/80 p-3"
              >
                <span className="text-xs font-semibold">{route.name}</span>
                <div className="mt-1 flex items-center gap-2 text-[10px] text-muted-foreground">
                  <span>{route.km} km</span>
                  <span className="text-border">·</span>
                  <span>{route.min} min</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
}
