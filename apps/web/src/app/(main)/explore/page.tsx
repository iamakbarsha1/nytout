"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, MapIcon, List, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { CategoryScroller } from "@/components/shared/category-scroller";
import { VENUE_CATEGORIES } from "@nytout/shared";
import type { VenueCategory } from "@nytout/shared";

export default function ExplorePage() {
  const [selectedCategory, setSelectedCategory] =
    useState<VenueCategory | null>(null);
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [openNow, setOpenNow] = useState(false);

  return (
    <div className="mx-auto max-w-lg">
      {/* Search bar */}
      <div className="sticky top-[57px] z-30 border-b border-border/30 bg-background/80 px-4 py-3 backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <div className="flex flex-1 items-center gap-2 rounded-xl bg-secondary px-3 py-2.5">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search biryani, cafes, desserts..."
              className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
          </div>
          <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-muted-foreground transition-colors hover:text-foreground">
            <SlidersHorizontal className="h-4 w-4" />
          </button>
        </div>

        {/* Quick filters row */}
        <div className="mt-2 flex items-center gap-2">
          {/* Open Now toggle — THE feature */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setOpenNow(!openNow)}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all",
              openNow
                ? "bg-nyt-open/20 text-nyt-open ring-1 ring-nyt-open/30"
                : "bg-secondary text-muted-foreground"
            )}
          >
            <Zap className={cn("h-3 w-3", openNow && "pulse-open")} />
            Open Now
          </motion.button>

          {/* View toggle */}
          <div className="flex rounded-lg bg-secondary p-0.5">
            <button
              onClick={() => setViewMode("list")}
              className={cn(
                "rounded-md px-2 py-1 text-xs transition-colors",
                viewMode === "list"
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground"
              )}
            >
              <List className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => setViewMode("map")}
              className={cn(
                "rounded-md px-2 py-1 text-xs transition-colors",
                viewMode === "map"
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground"
              )}
            >
              <MapIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Categories */}
      <section className="px-4 pt-3">
        <CategoryScroller
          categories={VENUE_CATEGORIES}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />
      </section>

      {/* Venue list / map placeholder */}
      <section className="mt-4 px-4 pb-6">
        {viewMode === "map" ? (
          <div className="flex aspect-square items-center justify-center rounded-2xl bg-secondary">
            <div className="text-center">
              <MapIcon className="mx-auto h-12 w-12 text-muted-foreground/30" />
              <p className="mt-2 text-sm text-muted-foreground">
                Map view — Google Maps integration
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {/* Skeleton cards */}
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-2xl bg-card"
              >
                <div className="skeleton-shimmer aspect-[16/10]" />
                <div className="space-y-2 p-3">
                  <div className="skeleton-shimmer h-4 w-3/4 rounded" />
                  <div className="skeleton-shimmer h-3 w-1/2 rounded" />
                </div>
              </div>
            ))}
            <p className="mt-2 text-center text-xs text-muted-foreground">
              Connect Supabase to load real venues
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
