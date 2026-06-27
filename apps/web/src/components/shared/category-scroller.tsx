"use client";

import { motion } from "framer-motion";
import {
  UtensilsCrossed,
  Coffee,
  IceCreamCone,
  Flame,
  Sparkles,
  Palette,
  Wind,
  Gamepad2,
  Building,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { VenueCategory } from "@nytout/shared";

const ICON_MAP: Record<string, React.ElementType> = {
  UtensilsCrossed,
  Coffee,
  IceCreamCone,
  Flame,
  Sparkles,
  Palette,
  Wind,
  Gamepad2,
  Building,
};

const GRADIENT_MAP: Record<VenueCategory, string> = {
  restaurant: "from-amber-500/20 to-orange-600/20",
  cafe: "from-teal-500/20 to-cyan-600/20",
  dessert: "from-pink-500/20 to-rose-600/20",
  street_food: "from-red-500/20 to-orange-500/20",
  experience: "from-violet-500/20 to-purple-600/20",
  cultural_space: "from-blue-500/20 to-indigo-600/20",
  shisha_lounge: "from-emerald-500/20 to-teal-600/20",
  game_cafe: "from-fuchsia-500/20 to-pink-600/20",
  rooftop: "from-sky-500/20 to-blue-600/20",
};

const ICON_COLOR_MAP: Record<VenueCategory, string> = {
  restaurant: "text-amber-400",
  cafe: "text-teal-400",
  dessert: "text-pink-400",
  street_food: "text-red-400",
  experience: "text-violet-400",
  cultural_space: "text-blue-400",
  shisha_lounge: "text-emerald-400",
  game_cafe: "text-fuchsia-400",
  rooftop: "text-sky-400",
};

interface CategoryScrollerProps {
  categories: {
    value: VenueCategory;
    label: string;
    icon: string;
  }[];
  selected?: VenueCategory | null;
  onSelect: (category: VenueCategory | null) => void;
}

export function CategoryScroller({
  categories,
  selected,
  onSelect,
}: CategoryScrollerProps) {
  return (
    <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 py-2">
      {categories.map((cat) => {
        const Icon = ICON_MAP[cat.icon];
        const isActive = selected === cat.value;

        return (
          <motion.button
            key={cat.value}
            whileTap={{ scale: 0.92 }}
            onClick={() => onSelect(isActive ? null : cat.value)}
            className={cn(
              "flex flex-shrink-0 flex-col items-center gap-1.5 rounded-2xl px-4 py-3 transition-all",
              isActive
                ? "bg-primary/15 ring-1 ring-primary/30"
                : "bg-secondary hover:bg-accent"
            )}
          >
            <div
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br",
                GRADIENT_MAP[cat.value]
              )}
            >
              {Icon && (
                <Icon
                  className={cn("h-5 w-5", ICON_COLOR_MAP[cat.value])}
                  strokeWidth={1.5}
                />
              )}
            </div>
            <span
              className={cn(
                "text-[10px] font-medium",
                isActive ? "text-primary" : "text-muted-foreground"
              )}
            >
              {cat.label}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
