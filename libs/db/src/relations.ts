import { relations } from "drizzle-orm";
import {
  users,
  venues,
  events,
  bookings,
  reviews,
  checkins,
  nightRoutes,
  rideEvents,
  bookmarks,
  crowdSnapshots,
  notifications,
  notificationPreferences,
  pushSubscriptions,
} from "./schema";

// ── Users ──────────────────────────────────────────────────────────────

export const usersRelations = relations(users, ({ many, one }) => ({
  venues: many(venues),
  organizedEvents: many(events),
  bookings: many(bookings),
  reviews: many(reviews),
  checkins: many(checkins),
  organizedRideEvents: many(rideEvents),
  bookmarks: many(bookmarks),
  notifications: many(notifications),
  notificationPreferences: one(notificationPreferences, {
    fields: [users.id],
    references: [notificationPreferences.user_id],
  }),
  pushSubscriptions: many(pushSubscriptions),
}));

// ── Venues ─────────────────────────────────────────────────────────────

export const venuesRelations = relations(venues, ({ one, many }) => ({
  owner: one(users, {
    fields: [venues.owner_id],
    references: [users.id],
  }),
  events: many(events),
  bookings: many(bookings),
  reviews: many(reviews),
  checkins: many(checkins),
  bookmarks: many(bookmarks),
  crowdSnapshots: many(crowdSnapshots),
}));

// ── Events ─────────────────────────────────────────────────────────────

export const eventsRelations = relations(events, ({ one, many }) => ({
  venue: one(venues, {
    fields: [events.venue_id],
    references: [venues.id],
  }),
  organizer: one(users, {
    fields: [events.organizer_id],
    references: [users.id],
  }),
  bookings: many(bookings),
}));

// ── Bookings ───────────────────────────────────────────────────────────

export const bookingsRelations = relations(bookings, ({ one }) => ({
  user: one(users, {
    fields: [bookings.user_id],
    references: [users.id],
  }),
  venue: one(venues, {
    fields: [bookings.venue_id],
    references: [venues.id],
  }),
  event: one(events, {
    fields: [bookings.event_id],
    references: [events.id],
  }),
}));

// ── Reviews ────────────────────────────────────────────────────────────

export const reviewsRelations = relations(reviews, ({ one }) => ({
  user: one(users, {
    fields: [reviews.user_id],
    references: [users.id],
  }),
  venue: one(venues, {
    fields: [reviews.venue_id],
    references: [venues.id],
  }),
}));

// ── Checkins ───────────────────────────────────────────────────────────

export const checkinsRelations = relations(checkins, ({ one }) => ({
  user: one(users, {
    fields: [checkins.user_id],
    references: [users.id],
  }),
  venue: one(venues, {
    fields: [checkins.venue_id],
    references: [venues.id],
  }),
}));

// ── Night Routes ───────────────────────────────────────────────────────

export const nightRoutesRelations = relations(nightRoutes, ({ many }) => ({
  rideEvents: many(rideEvents),
}));

// ── Ride Events ────────────────────────────────────────────────────────

export const rideEventsRelations = relations(rideEvents, ({ one }) => ({
  route: one(nightRoutes, {
    fields: [rideEvents.route_id],
    references: [nightRoutes.id],
  }),
  organizer: one(users, {
    fields: [rideEvents.organizer_id],
    references: [users.id],
  }),
}));

// ── Bookmarks ──────────────────────────────────────────────────────────

export const bookmarksRelations = relations(bookmarks, ({ one }) => ({
  user: one(users, {
    fields: [bookmarks.user_id],
    references: [users.id],
  }),
  venue: one(venues, {
    fields: [bookmarks.venue_id],
    references: [venues.id],
  }),
}));

// ── Crowd Snapshots ────────────────────────────────────────────────────

export const crowdSnapshotsRelations = relations(
  crowdSnapshots,
  ({ one }) => ({
    venue: one(venues, {
      fields: [crowdSnapshots.venue_id],
      references: [venues.id],
    }),
  })
);

// ── Notifications ──────────────────────────────────────────────────────

export const notificationsRelations = relations(notifications, ({ one }) => ({
  user: one(users, {
    fields: [notifications.user_id],
    references: [users.id],
  }),
}));

// ── Notification Preferences ───────────────────────────────────────────

export const notificationPreferencesRelations = relations(
  notificationPreferences,
  ({ one }) => ({
    user: one(users, {
      fields: [notificationPreferences.user_id],
      references: [users.id],
    }),
  })
);

// ── Push Subscriptions ─────────────────────────────────────────────────

export const pushSubscriptionsRelations = relations(
  pushSubscriptions,
  ({ one }) => ({
    user: one(users, {
      fields: [pushSubscriptions.user_id],
      references: [users.id],
    }),
  })
);
