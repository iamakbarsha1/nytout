"use client";

import { motion } from "framer-motion";
import {
  Settings,
  Bookmark,
  Star,
  MapPin,
  ChevronRight,
  LogIn,
  Car,
  Calendar,
  Heart,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const MENU_ITEMS = [
  {
    icon: Bookmark,
    label: "Saved Places",
    href: "/profile/bookmarks",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
  },
  {
    icon: Star,
    label: "My Reviews",
    href: "/profile",
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
  },
  {
    icon: Calendar,
    label: "My Bookings",
    href: "/bookings",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  {
    icon: Car,
    label: "My Rides",
    href: "/profile",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
  },
  {
    icon: Heart,
    label: "Lifestyle Settings",
    href: "/profile/settings",
    color: "text-pink-400",
    bg: "bg-pink-400/10",
    subtitle: "Prayer times, preferences",
  },
  {
    icon: Settings,
    label: "Settings",
    href: "/profile/settings",
    color: "text-muted-foreground",
    bg: "bg-secondary",
  },
];

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-lg">
      {/* Login prompt (unauthenticated state) */}
      <section className="px-4 pt-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-card p-6 text-center"
        >
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-secondary">
            <span className="text-3xl text-muted-foreground/50">N</span>
          </div>
          <h2 className="mt-4 font-heading text-lg font-bold">
            Join NytOut
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Save places, write reviews, plan rides with friends
          </p>
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground"
          >
            <LogIn className="h-4 w-4" />
            Sign in with Google
          </motion.button>
          <button className="mt-2 w-full rounded-xl bg-secondary py-3 text-sm font-medium text-foreground">
            Continue with Phone
          </button>
        </motion.div>
      </section>

      {/* Menu items */}
      <section className="mt-5 px-4 pb-6">
        <div className="overflow-hidden rounded-2xl bg-card">
          {MENU_ITEMS.map((item, i) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-accent",
                i !== 0 && "border-t border-border/30"
              )}
            >
              <div
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-xl",
                  item.bg
                )}
              >
                <item.icon className={cn("h-4 w-4", item.color)} />
              </div>
              <div className="flex-1">
                <span className="text-sm font-medium">{item.label}</span>
                {item.subtitle && (
                  <p className="text-[11px] text-muted-foreground">
                    {item.subtitle}
                  </p>
                )}
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground/50" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
