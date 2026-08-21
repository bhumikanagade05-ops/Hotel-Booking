import {
  useLocation,
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

import EmptyState from "../components/EmptyState";

import { formatCurrency } from "../utils/bookingUtils";
import { getFromStorage } from "../utils/storageUtils";
import { useAuth } from "../context/AuthContext";

function BookingConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuth();

  const booking = location.state || getFromStorage("hotelBookings", []).find(
    (item) => item.id === id && item.userId === user.id
  );

  if (!booking) {
    return (
      <section className="section">
        <div className="container">
          <EmptyState
            title="Booking not found"
            message="Please check your bookings."
            buttonText="My Bookings"
            buttonLink="/my-bookings"
          />
        </div>
      </section>
    );
  }

  return (
    <section className="confirmation section">
      <div className="container">
        <div className="confirmation-card card">
          <div className="success-icon">
            ✓
          </div>

          <h1>
            Booking Confirmed!
          </h1>

          <p>
            Your stay has been successfully
            booked.
          </p>

          <div className="booking-id">
            Booking ID:{" "}
            <strong>
              {booking.id}
            </strong>
          </div>

          <div className="confirmation-summary">
            <img
              src={`${booking.hotel.images[0]}&auto=format&fit=crop&w=500&q=80`}
              alt={booking.hotel.name}
            />

            <div>
              <h2>
                {booking.hotel.name}
              </h2>

              <p>
                📍{" "}
                {
                  booking.hotel.location
                }
              </p>

              <p>
                👤{" "}
                {
                  booking.guest.fullName
                }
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

              <h2>
                {formatCurrency(
                  booking.total
                )}
              </h2>
            </div>
          </div>

          <div className="confirmation-actions">
            <Link
              to="/my-bookings"
              className="btn btn-primary"
            >
              My Bookings
            </Link>

            <button
              className="btn btn-outline"
              onClick={() =>
                window.print()
              }
            >
              Print Booking
            </button>

            <button
              className="btn btn-outline"
              onClick={() =>
                navigate("/")
              }
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BookingConfirmation;
