"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Laugh,
  Music,
  Footprints,
  Hammer,
  Globe,
  Trophy,
  Car,
  ChevronRight,
  MapPin,
  Clock,
  Users,
  Ticket,
} from "lucide-react";
import { cn } from "@/lib/utils";

type TimeFilter = "today" | "weekend" | "week" | "month";

const TIME_FILTERS: { value: TimeFilter; label: string }[] = [
  { value: "today", label: "Today" },
  { value: "weekend", label: "This Weekend" },
  { value: "week", label: "This Week" },
  { value: "month", label: "This Month" },
];

const EVENT_TYPES = [
  { icon: Laugh, label: "Comedy", color: "text-yellow-400", bg: "bg-yellow-400/10" },
  { icon: Music, label: "Music", color: "text-pink-400", bg: "bg-pink-400/10" },
  { icon: Footprints, label: "Food Walk", color: "text-orange-400", bg: "bg-orange-400/10" },
  { icon: Hammer, label: "Workshop", color: "text-cyan-400", bg: "bg-cyan-400/10" },
  { icon: Globe, label: "Cultural", color: "text-blue-400", bg: "bg-blue-400/10" },
  { icon: Trophy, label: "Sports", color: "text-emerald-400", bg: "bg-emerald-400/10" },
  { icon: Car, label: "Night Ride", color: "text-violet-400", bg: "bg-violet-400/10" },
];

export default function EventsPage() {
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("weekend");

  return (
    <div className="mx-auto max-w-lg">
      {/* Time filter tabs */}
      <div className="no-scrollbar sticky top-[57px] z-30 flex gap-1 overflow-x-auto border-b border-border/30 bg-background/80 px-4 py-2 backdrop-blur-xl">
        {TIME_FILTERS.map((filter) => (
          <button
            key={filter.value}
            onClick={() => setTimeFilter(filter.value)}
            className={cn(
              "flex-shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
              timeFilter === filter.value
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Event categories horizontal scroll */}
      <section className="px-4 pt-3">
        <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4">
          {EVENT_TYPES.map((type) => (
            <motion.button
              key={type.label}
              whileTap={{ scale: 0.92 }}
              className="flex flex-shrink-0 flex-col items-center gap-1.5"
            >
              <div
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-2xl",
                  type.bg
                )}
              >
                <type.icon className={cn("h-5 w-5", type.color)} />
              </div>
              <span className="text-[10px] font-medium text-muted-foreground">
                {type.label}
              </span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Featured event */}
      <section className="mt-5 px-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="overflow-hidden rounded-2xl bg-gradient-to-br from-amber-500/15 via-orange-500/5 to-transparent"
        >
          <div className="p-4">
            <span className="inline-block rounded-full bg-primary/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
              Featured
            </span>
            <h3 className="mt-2 font-heading text-lg font-bold">
              Triplicane Midnight Food Walk
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              4 stops, 2.5 hours — biryani, street food, desserts & chai
            </p>
            <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="h-3 w-3 text-primary" />
                Sat, Jun 14
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3 text-primary" />
                10:00 PM
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3 text-primary" />
                Triplicane
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1 text-xs font-semibold text-primary">
                  <Ticket className="h-3.5 w-3.5" />
                  ₹299/person
                </span>
                <span className="text-xs text-muted-foreground">
                  · 8 spots left
                </span>
              </div>
              <motion.button
                whileTap={{ scale: 0.95 }}
                className="rounded-lg bg-primary px-4 py-2 text-xs font-bold text-primary-foreground"
              >
                Book Now
              </motion.button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Upcoming events */}
      <section className="mt-5 px-4 pb-6">
        <h2 className="font-heading text-sm font-semibold">Upcoming Events</h2>
        <div className="mt-3 flex flex-col gap-3">
          {/* Event skeleton cards */}
          {Array.from({ length: 3 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.06 }}
              className="flex gap-3 rounded-2xl bg-card p-3"
            >
              <div className="flex h-16 w-16 flex-shrink-0 flex-col items-center justify-center rounded-xl bg-secondary">
                <span className="text-lg font-bold text-primary">
                  {14 + i}
                </span>
                <span className="text-[10px] text-muted-foreground">Jun</span>
              </div>
              <div className="flex-1">
                <div className="skeleton-shimmer h-4 w-3/4 rounded" />
                <div className="skeleton-shimmer mt-1.5 h-3 w-1/2 rounded" />
                <div className="mt-2 flex items-center gap-2">
                  <div className="skeleton-shimmer h-3 w-16 rounded" />
                  <div className="skeleton-shimmer h-3 w-12 rounded" />
                </div>
              </div>
            </motion.div>
          ))}
          <p className="mt-2 text-center text-xs text-muted-foreground">
            Connect Supabase to load real events
          </p>
        </div>
      </section>
    </div>
  );
}
