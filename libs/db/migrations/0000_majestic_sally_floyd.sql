CREATE TYPE "public"."booking_item_type" AS ENUM('table', 'event', 'package', 'ride');--> statement-breakpoint
CREATE TYPE "public"."booking_status" AS ENUM('pending', 'confirmed', 'completed', 'cancelled', 'no_show');--> statement-breakpoint
CREATE TYPE "public"."booking_type" AS ENUM('external', 'in_app');--> statement-breakpoint
CREATE TYPE "public"."crowd_density" AS ENUM('empty', 'low', 'moderate', 'buzzing', 'packed');--> statement-breakpoint
CREATE TYPE "public"."event_category" AS ENUM('comedy', 'music', 'food_walk', 'workshop', 'cultural', 'art', 'sports_screening', 'meetup', 'night_ride');--> statement-breakpoint
CREATE TYPE "public"."event_status" AS ENUM('upcoming', 'ongoing', 'completed', 'cancelled');--> statement-breakpoint
CREATE TYPE "public"."notification_type" AS ENUM('booking_confirmed', 'booking_cancelled', 'event_reminder', 'crowd_alert', 'review_response', 'ride_invite');--> statement-breakpoint
CREATE TYPE "public"."payment_status" AS ENUM('pending', 'paid', 'refunded');--> statement-breakpoint
CREATE TYPE "public"."push_platform" AS ENUM('web', 'ios', 'android');--> statement-breakpoint
CREATE TYPE "public"."ride_event_status" AS ENUM('upcoming', 'ongoing', 'completed', 'cancelled');--> statement-breakpoint
CREATE TYPE "public"."route_type" AS ENUM('scenic', 'highway', 'coastal', 'city');--> statement-breakpoint
CREATE TYPE "public"."traffic_density" AS ENUM('empty', 'light', 'moderate');--> statement-breakpoint
CREATE TYPE "public"."user_role" AS ENUM('user', 'venue_owner', 'admin');--> statement-breakpoint
CREATE TYPE "public"."vehicle_type" AS ENUM('car', 'bike', 'any');--> statement-breakpoint
CREATE TYPE "public"."venue_category" AS ENUM('restaurant', 'cafe', 'dessert', 'street_food', 'experience', 'cultural_space', 'shisha_lounge', 'game_cafe', 'rooftop');--> statement-breakpoint
CREATE TYPE "public"."venue_status" AS ENUM('active', 'pending', 'inactive');--> statement-breakpoint
CREATE TYPE "public"."vibe_tag" AS ENUM('buzzing', 'chill', 'empty', 'crowded', 'romantic');--> statement-breakpoint
CREATE TYPE "public"."visit_type" AS ENUM('solo', 'couple', 'friends', 'family');--> statement-breakpoint
CREATE TABLE "bookings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"venue_id" uuid NOT NULL,
	"event_id" uuid,
	"booking_type" "booking_item_type" NOT NULL,
	"party_size" smallint,
	"booking_date" date,
	"booking_time" time,
	"special_requests" text,
	"amount" integer,
	"commission_amount" integer,
	"razorpay_order_id" varchar(100),
	"razorpay_payment_id" varchar(100),
	"payment_status" "payment_status" DEFAULT 'pending' NOT NULL,
	"status" "booking_status" DEFAULT 'pending' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "bookmarks" (
	"user_id" uuid NOT NULL,
	"venue_id" uuid NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "bookmarks_user_id_venue_id_pk" PRIMARY KEY("user_id","venue_id")
);
--> statement-breakpoint
CREATE TABLE "checkins" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"venue_id" uuid NOT NULL,
	"vibe_tag" "vibe_tag",
	"note" text,
	"photo_url" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "crowd_snapshots" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"venue_id" uuid NOT NULL,
	"density" "crowd_density" NOT NULL,
	"checkin_count" integer DEFAULT 0 NOT NULL,
	"computed_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"venue_id" uuid,
	"organizer_id" uuid NOT NULL,
	"title" varchar(200) NOT NULL,
	"slug" varchar(200) NOT NULL,
	"description" text,
	"category" "event_category" NOT NULL,
	"cover_photo_url" text,
	"photos" text[] DEFAULT '{}'::text[] NOT NULL,
	"starts_at" timestamp with time zone NOT NULL,
	"ends_at" timestamp with time zone,
	"location_name" varchar(200),
	"location_address" text,
	"location" "geography(Point, 4326)",
	"city" varchar(50) NOT NULL,
	"is_free" boolean DEFAULT true NOT NULL,
	"price" integer,
	"max_capacity" integer,
	"spots_remaining" integer,
	"booking_url" text,
	"booking_type" "booking_type",
	"interested_count" integer DEFAULT 0 NOT NULL,
	"going_count" integer DEFAULT 0 NOT NULL,
	"status" "event_status" DEFAULT 'upcoming' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "events_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "night_routes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(200) NOT NULL,
	"slug" varchar(200) NOT NULL,
	"description" text,
	"city" varchar(50) NOT NULL,
	"area" varchar(100) NOT NULL,
	"distance_km" numeric(5, 1) NOT NULL,
	"estimated_minutes" integer NOT NULL,
	"road_quality" smallint NOT NULL,
	"traffic_density" "traffic_density" NOT NULL,
	"route_type" "route_type" NOT NULL,
	"vehicle_types" text[] DEFAULT '{}'::text[] NOT NULL,
	"waypoints" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"photo_spots" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"pit_stop_venue_ids" uuid[] DEFAULT '{}'::uuid[] NOT NULL,
	"cover_photo_url" text,
	"photos" text[] DEFAULT '{}'::text[] NOT NULL,
	"avg_rating" numeric(2, 1),
	"review_count" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "night_routes_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "notification_preferences" (
	"user_id" uuid PRIMARY KEY NOT NULL,
	"push_enabled" boolean DEFAULT true NOT NULL,
	"email_enabled" boolean DEFAULT true NOT NULL,
	"booking_notifications" boolean DEFAULT true NOT NULL,
	"event_reminders" boolean DEFAULT true NOT NULL,
	"crowd_alerts" boolean DEFAULT true NOT NULL,
	"marketing" boolean DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE TABLE "notifications" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"type" "notification_type" NOT NULL,
	"title" varchar(200) NOT NULL,
	"body" text NOT NULL,
	"data" jsonb,
	"is_read" boolean DEFAULT false NOT NULL,
	"sent_via" text[] DEFAULT '{}'::text[] NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "push_subscriptions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"platform" "push_platform" NOT NULL,
	"token" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "reviews" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"venue_id" uuid NOT NULL,
	"rating" smallint NOT NULL,
	"text" text,
	"photos" text[] DEFAULT '{}'::text[] NOT NULL,
	"food_rating" smallint,
	"ambiance_rating" smallint,
	"service_rating" smallint,
	"safety_rating" smallint,
	"visit_type" "visit_type",
	"visited_at" date,
	"helpful_count" integer DEFAULT 0 NOT NULL,
	"owner_response" text,
	"owner_responded_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "reviews_user_venue_uniq" UNIQUE("user_id","venue_id")
);
--> statement-breakpoint
CREATE TABLE "ride_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"route_id" uuid NOT NULL,
	"organizer_id" uuid NOT NULL,
	"title" varchar(200) NOT NULL,
	"starts_at" timestamp with time zone NOT NULL,
	"meeting_point" text NOT NULL,
	"meeting_location" "geography(Point, 4326)",
	"max_riders" integer,
	"spots_remaining" integer,
	"vehicle_type" "vehicle_type" NOT NULL,
	"rsvp_count" integer DEFAULT 0 NOT NULL,
	"status" "ride_event_status" DEFAULT 'upcoming' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"email" varchar(255) NOT NULL,
	"name" varchar(100) NOT NULL,
	"phone" varchar(20),
	"avatar_url" text,
	"bio" text,
	"role" "user_role" DEFAULT 'user' NOT NULL,
	"preferred_areas" text[] DEFAULT '{}'::text[] NOT NULL,
	"food_preferences" text[] DEFAULT '{}'::text[] NOT NULL,
	"prayer_times" boolean DEFAULT false NOT NULL,
	"nearby_prayer_spaces" boolean DEFAULT false NOT NULL,
	"ramadan_mode" boolean DEFAULT false NOT NULL,
	"review_count" integer DEFAULT 0 NOT NULL,
	"is_trusted_reviewer" boolean DEFAULT false NOT NULL,
	"city" varchar(50) DEFAULT 'chennai' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "venues" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"owner_id" uuid,
	"name" varchar(200) NOT NULL,
	"slug" varchar(200) NOT NULL,
	"description" text,
	"category" "venue_category" NOT NULL,
	"cuisine_tags" text[] DEFAULT '{}'::text[] NOT NULL,
	"city" varchar(50) NOT NULL,
	"area" varchar(100) NOT NULL,
	"address" text NOT NULL,
	"location" "geography(Point, 4326)",
	"phone" varchar(20),
	"whatsapp" varchar(20),
	"website" text,
	"operating_hours" jsonb,
	"price_range" smallint,
	"is_clean_kitchen_verified" boolean DEFAULT false NOT NULL,
	"is_family_friendly" boolean DEFAULT false NOT NULL,
	"is_women_safe" boolean DEFAULT false NOT NULL,
	"is_late_night_verified" boolean DEFAULT false NOT NULL,
	"is_community_favorite" boolean DEFAULT false NOT NULL,
	"verified_at" timestamp with time zone,
	"avg_rating" numeric(2, 1),
	"review_count" integer DEFAULT 0 NOT NULL,
	"bookmark_count" integer DEFAULT 0 NOT NULL,
	"checkin_count" integer DEFAULT 0 NOT NULL,
	"cover_photo_url" text,
	"photos" text[] DEFAULT '{}'::text[] NOT NULL,
	"menu_pdf_url" text,
	"status" "venue_status" DEFAULT 'pending' NOT NULL,
	"is_featured" boolean DEFAULT false NOT NULL,
	"google_place_id" varchar(100),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "venues_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_venue_id_venues_id_fk" FOREIGN KEY ("venue_id") REFERENCES "public"."venues"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bookmarks" ADD CONSTRAINT "bookmarks_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bookmarks" ADD CONSTRAINT "bookmarks_venue_id_venues_id_fk" FOREIGN KEY ("venue_id") REFERENCES "public"."venues"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "checkins" ADD CONSTRAINT "checkins_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "checkins" ADD CONSTRAINT "checkins_venue_id_venues_id_fk" FOREIGN KEY ("venue_id") REFERENCES "public"."venues"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "crowd_snapshots" ADD CONSTRAINT "crowd_snapshots_venue_id_venues_id_fk" FOREIGN KEY ("venue_id") REFERENCES "public"."venues"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "events" ADD CONSTRAINT "events_venue_id_venues_id_fk" FOREIGN KEY ("venue_id") REFERENCES "public"."venues"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "events" ADD CONSTRAINT "events_organizer_id_users_id_fk" FOREIGN KEY ("organizer_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "notification_preferences" ADD CONSTRAINT "notification_preferences_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "push_subscriptions" ADD CONSTRAINT "push_subscriptions_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "reviews" ADD CONSTRAINT "reviews_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "reviews" ADD CONSTRAINT "reviews_venue_id_venues_id_fk" FOREIGN KEY ("venue_id") REFERENCES "public"."venues"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ride_events" ADD CONSTRAINT "ride_events_route_id_night_routes_id_fk" FOREIGN KEY ("route_id") REFERENCES "public"."night_routes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ride_events" ADD CONSTRAINT "ride_events_organizer_id_users_id_fk" FOREIGN KEY ("organizer_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "venues" ADD CONSTRAINT "venues_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "venues_location_idx" ON "venues" USING gist ("location");--> statement-breakpoint
CREATE INDEX "venues_city_category_idx" ON "venues" USING btree ("city","category");--> statement-breakpoint
CREATE INDEX "venues_city_area_idx" ON "venues" USING btree ("city","area");--> statement-breakpoint
CREATE INDEX "venues_slug_idx" ON "venues" USING btree ("slug");--> statement-breakpoint
CREATE INDEX "venues_cuisine_tags_idx" ON "venues" USING gin ("cuisine_tags");