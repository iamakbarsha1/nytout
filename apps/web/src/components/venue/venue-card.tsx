"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Star, Bookmark } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { OpenNowBadge } from "@/components/shared/open-now-badge";
import { TrustBadges } from "@/components/shared/trust-badges";
import type { Venue } from "@nytout/shared";
import { PRICE_RANGES } from "@nytout/shared";

interface VenueCardProps {
  venue: Venue;
  index?: number;
}

export function VenueCard({ venue, index = 0 }: VenueCardProps) {
  const priceLabel = PRICE_RANGES.find(
    (p) => p.value === venue.price_range
  )?.symbol;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link href={`/venue/${venue.slug}`} className="group block">
        <div className="overflow-hidden rounded-2xl bg-card transition-colors hover:bg-accent">
          {/* Image */}
          <div className="relative aspect-[16/10] overflow-hidden">
            {venue.cover_photo_url ? (
              <Image
                src={venue.cover_photo_url}
                alt={venue.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-secondary">
                <span className="text-3xl text-muted-foreground">
                  {venue.name.charAt(0)}
                </span>
              </div>
            )}

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            {/* Top badges */}
            <div className="absolute left-3 top-3 flex items-center gap-2">
              <OpenNowBadge
                isOpen={venue.is_open_now}
                closingInMinutes={venue.closing_in_minutes}
              />
              {venue.is_featured && (
                <span className="rounded-full bg-primary/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                  Featured
                </span>
              )}
            </div>

            {/* Bookmark */}
            <motion.button
              whileTap={{ scale: 0.85 }}
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 backdrop-blur-sm transition-colors hover:bg-black/60"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              <Bookmark className="h-4 w-4 text-white" />
            </motion.button>

            {/* Bottom info overlay */}
            <div className="absolute bottom-3 left-3 right-3">
              <h3 className="text-base font-bold text-white drop-shadow-lg">
                {venue.name}
              </h3>
              <div className="mt-0.5 flex items-center gap-2 text-xs text-white/80">
                <span className="flex items-center gap-0.5">
                  <MapPin className="h-3 w-3" />
                  {venue.area}
                </span>
                {venue.distance_km !== undefined && (
                  <>
                    <span className="text-white/40">·</span>
                    <span>{venue.distance_km.toFixed(1)} km</span>
                  </>
                )}
                <span className="text-white/40">·</span>
                <span>{priceLabel}</span>
              </div>
            </div>
          </div>

          {/* Card body */}
          <div className="px-3 py-2.5">
            {/* Rating + cuisines */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 rounded-md bg-primary/10 px-1.5 py-0.5 text-xs font-semibold text-primary">
                  <Star className="h-3 w-3 fill-primary" />
                  {venue.avg_rating.toFixed(1)}
                </span>
                <span className="text-xs text-muted-foreground">
                  {venue.review_count} reviews
                </span>
              </div>
              <div className="flex gap-1">
                {venue.cuisine_tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-secondary px-2 py-0.5 text-[10px] text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Trust badges */}
            <TrustBadges
              isCleanKitchenVerified={venue.is_clean_kitchen_verified}
              isFamilyFriendly={venue.is_family_friendly}
              isWomenSafe={venue.is_women_safe}
              isLateNightVerified={venue.is_late_night_verified}
              isCommunityFavorite={venue.is_community_favorite}
              compact
              className="mt-2"
            />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
