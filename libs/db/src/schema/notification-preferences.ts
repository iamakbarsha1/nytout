import { pgTable, uuid, boolean } from "drizzle-orm/pg-core";
import { users } from "./users";

export const notificationPreferences = pgTable("notification_preferences", {
  user_id: uuid("user_id")
    .primaryKey()
    .references(() => users.id),
  push_enabled: boolean("push_enabled").default(true).notNull(),
  email_enabled: boolean("email_enabled").default(true).notNull(),
  booking_notifications: boolean("booking_notifications")
    .default(true)
    .notNull(),
  event_reminders: boolean("event_reminders").default(true).notNull(),
  crowd_alerts: boolean("crowd_alerts").default(true).notNull(),
  marketing: boolean("marketing").default(false).notNull(),
});
