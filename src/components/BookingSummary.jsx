import {
  calculateBookingPrice,
  calculateNights,
  formatCurrency,
} from "../utils/bookingUtils";

function BookingSummary({
  hotel,
  room,
  roomSelections = [room],
  searchData,
}) {
  if (!hotel || !room) return null;

  const nights = calculateNights(
    searchData.checkIn,
    searchData.checkOut
  );

  const pricing = roomSelections.reduce((total, selectedRoom) => {
    const roomPricing = calculateBookingPrice({ roomPrice: selectedRoom.price, nights, rooms: selectedRoom.quantity || 1 });
    return { subtotal: total.subtotal + roomPricing.subtotal, taxes: total.taxes + roomPricing.taxes, serviceFee: 500, total: total.total + roomPricing.total - 500 };
  }, { subtotal: 0, taxes: 0, serviceFee: 500, total: 500 });
  const rooms = roomSelections.reduce((total, selectedRoom) => total + (selectedRoom.quantity || 1), 0);

  return (
    <div className="booking-summary card">
      <h3>Booking Summary</h3>

      <div className="summary-row">
        <span>Hotel</span>
        <strong>{hotel.name}</strong>
      </div>

      <div className="summary-row">
        <span>Room</span>
        <strong>{roomSelections.map((selectedRoom) => `${selectedRoom.name} x${selectedRoom.quantity || 1}`).join(", ")}</strong>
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
          {formatCurrency(pricing.subtotal)}
        </strong>
      </div>

      <div className="summary-row">
        <span>Taxes</span>
        <strong>
          {formatCurrency(pricing.taxes)}
        </strong>
      </div>

      <div className="summary-row">
        <span>Service Fee</span>
        <strong>
          {formatCurrency(pricing.serviceFee)}
        </strong>
      </div>

      <hr />

      <div className="summary-total">
        <span>Total</span>

        <h2>
          {formatCurrency(pricing.total)}
        </h2>
      </div>
    </div>
  );
}

export default BookingSummary;