import type { Venue } from "./venue";
import type { NytEvent } from "./event";
import type { Checkin } from "./checkin";
import type { RideEvent } from "./ride";

export type FeedItem =
  | { type: "checkin"; data: Checkin }
  | { type: "event"; data: NytEvent }
  | { type: "trending"; data: { venue: Venue; checkin_count: number } }
  | { type: "new_venue"; data: Venue }
  | { type: "staff_pick"; data: { venue: Venue; note: string } }
  | { type: "ride_event"; data: RideEvent };
