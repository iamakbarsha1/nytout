import {
  ShieldCheck,
  Heart,
  Users,
  Clock,
  Star,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface TrustBadgesProps {
  isCleanKitchenVerified?: boolean;
  isFamilyFriendly?: boolean;
  isWomenSafe?: boolean;
  isLateNightVerified?: boolean;
  isCommunityFavorite?: boolean;
  compact?: boolean;
  className?: string;
}

const BADGES = [
  {
    key: "isCleanKitchenVerified" as const,
    label: "Clean Kitchen",
    shortLabel: "Clean",
    icon: ShieldCheck,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
  },
  {
    key: "isFamilyFriendly" as const,
    label: "Family Friendly",
    shortLabel: "Family",
    icon: Users,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  {
    key: "isWomenSafe" as const,
    label: "Women Safe",
    shortLabel: "Safe",
    icon: Heart,
    color: "text-pink-400",
    bg: "bg-pink-400/10",
  },
  {
    key: "isLateNightVerified" as const,
    label: "Late Night Verified",
    shortLabel: "Late Night",
    icon: Clock,
    color: "text-purple-400",
    bg: "bg-purple-400/10",
  },
  {
    key: "isCommunityFavorite" as const,
    label: "Community Favorite",
    shortLabel: "Favorite",
    icon: Star,
    color: "text-amber-400",
    bg: "bg-amber-400/10",
  },
] as const;

export function TrustBadges({
  isCleanKitchenVerified,
  isFamilyFriendly,
  isWomenSafe,
  isLateNightVerified,
  isCommunityFavorite,
  compact = false,
  className,
}: TrustBadgesProps) {
  const values = {
    isCleanKitchenVerified,
    isFamilyFriendly,
    isWomenSafe,
    isLateNightVerified,
    isCommunityFavorite,
  };

  const activeBadges = BADGES.filter((badge) => values[badge.key]);

  if (activeBadges.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {activeBadges.map((badge) => (
        <span
          key={badge.key}
          className={cn(
            "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-medium",
            badge.bg,
            badge.color
          )}
        >
          <badge.icon className="h-3 w-3" />
          {!compact && (
            <span>{compact ? badge.shortLabel : badge.label}</span>
          )}
          {compact && <span>{badge.shortLabel}</span>}
        </span>
      ))}
    </div>
  );
}
