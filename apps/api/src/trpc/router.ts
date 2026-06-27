import { router } from "./trpc.js";
import { venueRouter } from "./routers/venue.js";
import { eventRouter } from "./routers/event.js";
import { bookingRouter } from "./routers/booking.js";
import { reviewRouter } from "./routers/review.js";
import { checkinRouter } from "./routers/checkin.js";
import { rideRouter } from "./routers/ride.js";
import { userRouter } from "./routers/user.js";
import { searchRouter } from "./routers/search.js";
import { notificationRouter } from "./routers/notification.js";
import { uploadRouter } from "./routers/upload.js";
import { adminRouter } from "./routers/admin.js";

export const appRouter = router({
  venue: venueRouter,
  event: eventRouter,
  booking: bookingRouter,
  review: reviewRouter,
  checkin: checkinRouter,
  ride: rideRouter,
  user: userRouter,
  search: searchRouter,
  notification: notificationRouter,
  upload: uploadRouter,
  admin: adminRouter,
});

export type AppRouter = typeof appRouter;
