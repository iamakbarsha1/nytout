import { pgTable, uuid, timestamp, primaryKey } from "drizzle-orm/pg-core";
import { users } from "./users";
import { venues } from "./venues";

export const bookmarks = pgTable(
  "bookmarks",
  {
    user_id: uuid("user_id")
      .references(() => users.id)
      .notNull(),
    venue_id: uuid("venue_id")
      .references(() => venues.id)
      .notNull(),
    created_at: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [primaryKey({ columns: [table.user_id, table.venue_id] })]
);
