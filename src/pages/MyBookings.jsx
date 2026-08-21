import { useEffect, useState } from "react";

import EmptyState from "../components/EmptyState";

import { formatCurrency } from "../utils/bookingUtils";
import { getTodayString } from "../utils/bookingUtils";
import { getFromStorage, saveToStorage } from "../utils/storageUtils";
import { useAuth } from "../context/AuthContext";

function MyBookings() {
  const [bookings, setBookings] =
    useState([]);
  const { user } = useAuth();

  useEffect(() => {
    const today = getTodayString();
    const saved = getFromStorage("hotelBookings", []).filter(
      (booking) => booking.userId === user.id && booking.searchData.checkOut >= today
    );

    setBookings(saved);
  }, [user.id]);

  const deleteBooking = (id) => {
    const updated = bookings.filter(
      (booking) =>
        booking.id !== id
    );

    setBookings(updated);

    const allBookings = getFromStorage("hotelBookings", []).filter((booking) => booking.userId !== user.id || booking.id !== id);
    saveToStorage("hotelBookings", allBookings);
  };

  if (bookings.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <EmptyState
            icon="📅"
            title="No bookings yet"
            message="Your future trips will appear here."
          />
        </div>
      </section>
    );
  }

  return (
    <section className="bookings-page section">
      <div className="container">
        <h1 className="section-title">
          My Bookings
        </h1>

        <div className="bookings-list">
          {bookings.map(
            (booking) => (
              <div
                className="booking-card card"
                key={booking.id}
              >
                <img
                  src={`${booking.hotel.images[0]}&auto=format&fit=crop&w=500&q=80`}
                  alt={
                    booking.hotel.name
                  }
                />

                <div className="booking-info">
                  <span className="status">
                    {booking.status}
                  </span>

                  <h2>
                    {booking.hotel.name}
                  </h2>

                  <p>
                    📍{" "}
                    {booking.hotel.location}
                  </p>

                  <p>
                    🛏{" "}
                    {(booking.roomSelections || [booking.room]).map((room) => `${room.name} x${room.quantity || 1}`).join(", ")}
                  </p>

                  <p>
                    📅{" "}
                    {
                      booking.searchData
                        .checkIn
                    }{" "}
                    →{" "}
                    {
                      booking.searchData
                        .checkOut
                    }
                  </p>

                  <p>
                    👤{" "}
                    {
                      booking.searchData
                        .guests
                    }{" "}
                    Guests
                  </p>

                  <p>
                    Booking ID:{" "}
                    <strong>
                      {booking.id}
                    </strong>
                  </p>

                  <h3>
                    {formatCurrency(
                      booking.total
                    )}
                  </h3>
                </div>

                <div className="booking-actions">
                  <button
                    className="btn btn-outline"
                    onClick={() =>
                      window.print()
                    }
                  >
                    Print
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteBooking(
                        booking.id
                      )
                    }
                  >
                    Delete
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}

export default MyBookings;
