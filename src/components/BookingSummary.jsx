import {
  calculateBookingPrice,
  calculateNights,
  formatCurrency,
} from "../utils/bookingUtils";

function BookingSummary({
  hotel,
  room,
  searchData,
}) {
  if (!hotel || !room) return null;

  const nights = calculateNights(
    searchData.checkIn,
    searchData.checkOut
  );

  const rooms =
    room.quantity ||
    searchData.rooms ||
    1;

  const {
    subtotal,
    taxes,
    serviceFee,
    total,
  } = calculateBookingPrice({
    roomPrice: room.price,
    nights,
    rooms,
  });

  return (
    <div className="booking-summary card">
      <h3>Booking Summary</h3>

      <div className="summary-row">
        <span>Hotel</span>
        <strong>{hotel.name}</strong>
      </div>

      <div className="summary-row">
        <span>Room</span>
        <strong>{room.name}</strong>
      </div>

      <div className="summary-row">
        <span>Nights</span>
        <strong>{nights}</strong>
      </div>

      <div className="summary-row">
        <span>Rooms</span>
        <strong>{rooms}</strong>
      </div>

      <div className="summary-row">
        <span>Room Price</span>
        <strong>
          {formatCurrency(subtotal)}
        </strong>
      </div>

      <div className="summary-row">
        <span>Taxes</span>
        <strong>
          {formatCurrency(taxes)}
        </strong>
      </div>

      <div className="summary-row">
        <span>Service Fee</span>
        <strong>
          {formatCurrency(serviceFee)}
        </strong>
      </div>

      <hr />

      <div className="summary-total">
        <span>Total</span>

        <h2>
          {formatCurrency(total)}
        </h2>
      </div>
    </div>
  );
}

export default BookingSummary;