"use client";

import Link from "next/link";
import { Search, MapPin, Bell } from "lucide-react";
import { motion } from "framer-motion";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/30 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-lg items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">N</span>
          </div>
          <span className="font-heading text-lg font-bold tracking-tight">
            Nyt<span className="text-primary">Out</span>
          </span>
        </Link>

        {/* Location pill */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-1 rounded-full bg-secondary px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <MapPin className="h-3 w-3 text-primary" />
          <span className="max-w-[100px] truncate">Chennai</span>
        </motion.button>

        {/* Actions */}
        <div className="flex items-center gap-1">
          <Link
            href="/search"
            className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <Search className="h-5 w-5" />
          </Link>
          <button className="relative flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
            <Bell className="h-5 w-5" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary" />
          </button>
        </div>
      </div>
    </header>
  );
}
