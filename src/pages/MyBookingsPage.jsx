import { useEffect, useState } from "react";
import SiteHeader from "../components/SiteHeader";
import "./MyBookingsPage.css"

function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [removalMessage, setRemovalMessage] = useState("");

  useEffect(() => {
    try {
      const savedBookings = JSON.parse(
        localStorage.getItem("cinematchBookings") || "[]"
      );

      setBookings(Array.isArray(savedBookings) ? savedBookings : []);
    } catch {
      setBookings([]);
    }
  }, []);

    const handleRemoveBooking = (bookingId) => {
        const updatedBookings = bookings.filter(
        (booking) => booking.id !== bookingId
        );

        localStorage.setItem(
        "cinematchBookings",
        JSON.stringify(updatedBookings)
        );

        setBookings(updatedBookings);
        setRemovalMessage("Booking removed successfully.");
    };

  return (
    <>
      <SiteHeader />

      <main className="booking-page">
        <section className="booking-intro">
          <p className="booking-eyebrow">YOUR CINEMATCH ACTIVITY</p>
          <h1>My Bookings</h1>
          <p className="booking-subtitle">
            Your saved demo bookings appear here.
          </p>
        </section>

        {removalMessage && (
          <p role="status" aria-live="polite">
            {removalMessage}
          </p>
        )}
        {bookings.length === 0 ? (
          <p className="booking-status" role="status">
            You haven’t saved any demo bookings yet.
          </p>
        ) : (
          <section className="my-bookings-list">
            {bookings.map((booking) => (
              <article className="my-booking-card" key={booking.id}>
                <h2>{booking.movieTitle}</h2>
                <p>
                    Booking reference: <strong>{booking.id}</strong>
                </p>
                <p>Showtime: {booking.showtime}</p>
                <p>Seats: {booking.seats.join(", ")}</p>
                <p>Total: LKR {booking.totalPrice.toLocaleString("en-LK")}</p>
                <p>
                  Saved:{" "}
                  {new Date(booking.createdAt).toLocaleString("en-LK")}
                </p>
                <p className="booking-demo-note">
                  Demo only — no real seats have been reserved.
                </p>
                 <button
                    type="button"
                    aria-label={`Remove booking for ${booking.movieTitle}`}
                    onClick={() => handleRemoveBooking(booking.id)}
                  >
                    Remove booking
                  </button>
              </article>
            ))}
          </section>
        )}
      </main>
    </>
  );
}

export default MyBookingsPage;