"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, ArrowLeft, Clock, TrendingUp, X } from "lucide-react";
import Link from "next/link";

const POPULAR_SEARCHES = [
  "Biryani",
  "Late night",
  "Dessert near me",
  "Shawarma",
  "Midnight chai",
  "Rooftop cafe",
  "Family dinner",
];

const TRENDING = [
  { query: "midnight biryani triplicane", count: "120+ searches" },
  { query: "late night desserts chennai", count: "85+ searches" },
  { query: "ECR night drive", count: "60+ searches" },
  { query: "open now near me", count: "200+ searches" },
];

export default function SearchPage() {
  const [query, setQuery] = useState("");

  return (
    <div className="mx-auto max-w-lg">
      {/* Search header */}
      <div className="sticky top-0 z-40 border-b border-border/30 bg-background px-4 py-3">
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="flex flex-1 items-center gap-2 rounded-xl bg-secondary px-3 py-2.5">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search food, events, rides..."
              className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button onClick={() => setQuery("")}>
                <X className="h-4 w-4 text-muted-foreground" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Popular searches */}
      <section className="px-4 pt-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Popular
        </h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {POPULAR_SEARCHES.map((term) => (
            <motion.button
              key={term}
              whileTap={{ scale: 0.95 }}
              onClick={() => setQuery(term)}
              className="rounded-full bg-secondary px-3 py-1.5 text-xs text-foreground transition-colors hover:bg-accent"
            >
              {term}
            </motion.button>
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="mt-5 px-4 pb-6">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Trending
        </h3>
        <div className="mt-2 flex flex-col">
          {TRENDING.map((item, i) => (
            <motion.button
              key={item.query}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setQuery(item.query)}
              className="flex items-center gap-3 rounded-xl px-2 py-3 transition-colors hover:bg-secondary"
            >
              <TrendingUp className="h-4 w-4 text-primary" />
              <div className="flex-1 text-left">
                <p className="text-sm">{item.query}</p>
                <p className="text-[11px] text-muted-foreground">
                  {item.count}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </section>
    </div>
  );
}
