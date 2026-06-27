"use client";

import { cn } from "@/lib/utils";

interface OpenNowBadgeProps {
  isOpen?: boolean;
  closingInMinutes?: number | null;
  className?: string;
}

export function OpenNowBadge({
  isOpen = false,
  closingInMinutes,
  className,
}: OpenNowBadgeProps) {
  if (!isOpen) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1 rounded-full bg-nyt-closed/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-nyt-closed",
          className
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-nyt-closed" />
        Closed
      </span>
    );
  }

  if (closingInMinutes && closingInMinutes <= 60) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1 rounded-full bg-nyt-closing/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-nyt-closing",
          className
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-nyt-closing pulse-open" />
        Closing in {closingInMinutes}m
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-nyt-open/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-nyt-open",
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-nyt-open pulse-open" />
      Open Now
    </span>
  );
}
