export interface Notification {
  id: string;
  user_id: string;
  type: NotificationType;
  title: string;
  body: string;
  data: Record<string, unknown> | null;
  is_read: boolean;
  sent_via: NotificationChannel[];
  created_at: string;
}

export type NotificationType =
  | "booking_confirmed"
  | "booking_cancelled"
  | "event_reminder"
  | "crowd_alert"
  | "review_response"
  | "ride_invite";

export type NotificationChannel = "push" | "email" | "in_app";

export interface NotificationPreferences {
  user_id: string;
  push_enabled: boolean;
  email_enabled: boolean;
  booking_notifications: boolean;
  event_reminders: boolean;
  crowd_alerts: boolean;
  marketing: boolean;
}

export interface PushSubscription {
  id: string;
  user_id: string;
  platform: PushPlatform;
  token: string;
  created_at: string;
}

export type PushPlatform = "web" | "ios" | "android";
