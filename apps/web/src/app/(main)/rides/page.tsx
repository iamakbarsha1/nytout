"use client";

import { motion } from "framer-motion";
import {
  Car,
  Bike,
  Route,
  Users,
  Calendar,
  ChevronRight,
  Shield,
  MapPin,
  Fuel,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { NIGHT_ROUTES_CHENNAI } from "@/config/constants";

const ROUTE_TYPE_COLORS: Record<string, { bg: string; text: string }> = {
  scenic: { bg: "from-emerald-500/20 to-teal-500/20", text: "text-emerald-400" },
  highway: { bg: "from-blue-500/20 to-indigo-500/20", text: "text-blue-400" },
  coastal: { bg: "from-cyan-500/20 to-sky-500/20", text: "text-cyan-400" },
  city: { bg: "from-amber-500/20 to-orange-500/20", text: "text-amber-400" },
};

export default function RidesPage() {
  return (
    <div className="mx-auto max-w-lg">
      {/* Hero */}
      <section className="px-4 pt-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-gradient-to-br from-violet-500/15 via-purple-500/5 to-transparent p-5"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/20">
              <Car className="h-7 w-7 text-violet-400" strokeWidth={1.5} />
            </div>
            <div>
              <h1 className="font-heading text-xl font-bold">Night Rides</h1>
              <p className="mt-0.5 text-sm text-muted-foreground">
                Empty roads. Ocean breeze. Midnight drives.
              </p>
            </div>
          </div>

          {/* Quick stats */}
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              { icon: Route, label: "Routes", value: "5" },
              { icon: Users, label: "Riders", value: "120+" },
              { icon: Calendar, label: "This Week", value: "3 rides" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-card/60 p-2.5 text-center"
              >
                <stat.icon className="mx-auto h-4 w-4 text-violet-400" />
                <p className="mt-1 text-sm font-bold">{stat.value}</p>
                <p className="text-[10px] text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Vehicle filter */}
      <section className="mt-4 px-4">
        <div className="flex gap-2">
          {[
            { icon: "🚗", label: "All Rides", active: true },
            { icon: "🏎️", label: "Car Only", active: false },
            { icon: "🏍️", label: "Bike Only", active: false },
          ].map((filter) => (
            <motion.button
              key={filter.label}
              whileTap={{ scale: 0.95 }}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                filter.active
                  ? "bg-primary/15 text-primary ring-1 ring-primary/30"
                  : "bg-secondary text-muted-foreground"
              )}
            >
              <span>{filter.icon}</span>
              {filter.label}
            </motion.button>
          ))}
        </div>
      </section>

      {/* Safety banner */}
      <section className="mt-4 px-4">
        <div className="flex items-center gap-3 rounded-xl bg-emerald-500/10 px-3 py-2.5">
          <Shield className="h-4 w-4 text-emerald-400" />
          <p className="flex-1 text-xs text-emerald-300/80">
            Share live location with emergency contacts during rides
          </p>
          <ChevronRight className="h-4 w-4 text-emerald-400/50" />
        </div>
      </section>

      {/* Routes */}
      <section className="mt-5 px-4">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-sm font-semibold">
            Popular Routes
          </h2>
          <button className="flex items-center gap-0.5 text-xs text-primary">
            View map <ChevronRight className="h-3 w-3" />
          </button>
        </div>

        <div className="mt-3 flex flex-col gap-3">
          {NIGHT_ROUTES_CHENNAI.map((route, i) => {
            const colors = ROUTE_TYPE_COLORS[route.route_type] ?? ROUTE_TYPE_COLORS.city;
            return (
              <motion.div
                key={route.slug}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="overflow-hidden rounded-2xl bg-card transition-colors hover:bg-accent"
              >
                {/* Route header */}
                <div className="relative overflow-hidden">
                  <div
                    className={cn(
                      "bg-gradient-to-r p-4",
                      colors.bg
                    )}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <span
                          className={cn(
                            "inline-block rounded-full bg-black/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                            colors.text
                          )}
                        >
                          {route.route_type}
                        </span>
                        <h3 className="mt-2 text-base font-bold">
                          {route.name}
                        </h3>
                        <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                          {route.description}
                        </p>
                      </div>
                      <Route
                        className={cn("h-8 w-8 opacity-30", colors.text)}
                      />
                    </div>
                  </div>
                </div>

                {/* Route stats */}
                <div className="flex items-center justify-between px-4 py-3">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Route className="h-3.5 w-3.5 text-primary" />
                      {route.distance_km} km
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <span className="text-primary">⏱</span>
                      {route.estimated_minutes} min
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Fuel className="h-3.5 w-3.5 text-primary" />
                      ~₹{Math.round(route.distance_km * 5)}
                    </span>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    className="rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/20"
                  >
                    Start Ride
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Upcoming ride events */}
      <section className="mt-6 px-4 pb-6">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-sm font-semibold">
            Upcoming Group Rides
          </h2>
          <button className="flex items-center gap-0.5 text-xs text-primary">
            See all <ChevronRight className="h-3 w-3" />
          </button>
        </div>
        <div className="mt-3 rounded-2xl border border-dashed border-border/50 p-8 text-center">
          <Users className="mx-auto h-8 w-8 text-muted-foreground/30" />
          <p className="mt-2 text-sm text-muted-foreground">
            No group rides scheduled yet
          </p>
          <p className="mt-1 text-xs text-muted-foreground/60">
            Be the first to organize a midnight ride
          </p>
        </div>
      </section>
    </div>
  );
}
