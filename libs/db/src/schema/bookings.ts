import {
  pgTable,
  uuid,
  varchar,
  text,
  smallint,
  integer,
  date,
  time,
  timestamp,
  pgEnum,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { users } from "./users";
import { venues } from "./venues";
import { events } from "./events";

export const bookingItemTypeEnum = pgEnum("booking_item_type", [
  "table",
  "event",
  "package",
  "ride",
]);

export const paymentStatusEnum = pgEnum("payment_status", [
  "pending",
  "paid",
  "refunded",
]);

export const bookingStatusEnum = pgEnum("booking_status", [
  "pending",
  "confirmed",
  "completed",
  "cancelled",
  "no_show",
]);

export const bookings = pgTable("bookings", {
  id: uuid("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  user_id: uuid("user_id")
    .references(() => users.id)
    .notNull(),
  venue_id: uuid("venue_id")
    .references(() => venues.id)
    .notNull(),
  event_id: uuid("event_id").references(() => events.id),
  booking_type: bookingItemTypeEnum("booking_type").notNull(),
  party_size: smallint("party_size"),
  booking_date: date("booking_date"),
  booking_time: time("booking_time"),
  special_requests: text("special_requests"),
  amount: integer("amount"),
  commission_amount: integer("commission_amount"),
  razorpay_order_id: varchar("razorpay_order_id", { length: 100 }),
  razorpay_payment_id: varchar("razorpay_payment_id", { length: 100 }),
  payment_status: paymentStatusEnum("payment_status")
    .default("pending")
    .notNull(),
  status: bookingStatusEnum("status").default("pending").notNull(),
  created_at: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updated_at: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});
