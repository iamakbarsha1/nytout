import type { Venue } from "./venue";
import type { NytEvent } from "./event";

export interface Booking {
  id: string;
  user_id: string;
  venue_id: string;
  event_id: string | null;
  booking_type: BookingItemType;
  party_size: number | null;
  booking_date: string | null;
  booking_time: string | null;
  special_requests: string | null;
  amount: number | null;
  commission_amount: number | null;
  razorpay_order_id: string | null;
  razorpay_payment_id: string | null;
  payment_status: PaymentStatus;
  status: BookingStatus;
  created_at: string;
  updated_at: string;
  venue?: Venue;
  event?: NytEvent;
}

export type BookingItemType = "table" | "event" | "package" | "ride";
export type PaymentStatus = "pending" | "paid" | "refunded";
export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled" | "no_show";
