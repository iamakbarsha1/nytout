"use client";

import Image from "next/image";
import Link from "next/link";
import { Route, Clock, Gauge, Star, Users } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { NightRoute } from "@nytout/shared";

interface RideCardProps {
  route: NightRoute;
  index?: number;
}

const ROUTE_TYPE_COLORS: Record<string, string> = {
  scenic: "from-emerald-500/20 to-teal-500/20 text-emerald-400",
  highway: "from-blue-500/20 to-indigo-500/20 text-blue-400",
  coastal: "from-cyan-500/20 to-sky-500/20 text-cyan-400",
  city: "from-amber-500/20 to-orange-500/20 text-amber-400",
};

export function RideCard({ route, index = 0 }: RideCardProps) {
  const typeStyle = ROUTE_TYPE_COLORS[route.route_type] ?? ROUTE_TYPE_COLORS.city;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link href={`/rides/${route.slug}`} className="group block">
        <div className="overflow-hidden rounded-2xl bg-card transition-colors hover:bg-accent">
          {/* Image */}
          <div className="relative aspect-[2/1] overflow-hidden">
            {route.cover_photo_url ? (
              <Image
                src={route.cover_photo_url}
                alt={route.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-secondary to-accent">
                <Route className="h-12 w-12 text-muted-foreground/30" />
              </div>
            )}

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Route type badge */}
            <div className="absolute left-3 top-3">
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full bg-gradient-to-r px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-sm",
                  typeStyle
                )}
              >
                {route.route_type}
              </span>
            </div>

            {/* Vehicle types */}
            <div className="absolute right-3 top-3 flex gap-1">
              {route.vehicle_types.map((type) => (
                <span
                  key={type}
                  className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm"
                >
                  {type === "car" ? "🚗" : "🏍️"} {type}
                </span>
              ))}
            </div>

            {/* Bottom info */}
            <div className="absolute bottom-3 left-3 right-3">
              <h3 className="text-base font-bold text-white drop-shadow-lg">
                {route.name}
              </h3>
              {route.description && (
                <p className="mt-0.5 line-clamp-1 text-xs text-white/70">
                  {route.description}
                </p>
              )}
            </div>
          </div>

          {/* Stats bar */}
          <div className="flex items-center justify-between px-3 py-2.5">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Route className="h-3.5 w-3.5 text-primary" />
                {route.distance_km} km
              </span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5 text-primary" />
                {route.estimated_minutes} min
              </span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Gauge className="h-3.5 w-3.5 text-primary" />
                {route.road_quality}/5
              </span>
            </div>
            {route.avg_rating > 0 && (
              <span className="flex items-center gap-1 rounded-md bg-primary/10 px-1.5 py-0.5 text-xs font-semibold text-primary">
                <Star className="h-3 w-3 fill-primary" />
                {route.avg_rating.toFixed(1)}
              </span>
            )}
          </div>

          {/* Pit stops count */}
          {route.pit_stop_venue_ids.length > 0 && (
            <div className="border-t border-border/30 px-3 py-2">
              <span className="text-[11px] text-muted-foreground">
                {route.pit_stop_venue_ids.length} pit stop
                {route.pit_stop_venue_ids.length > 1 ? "s" : ""} along this route
              </span>
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
