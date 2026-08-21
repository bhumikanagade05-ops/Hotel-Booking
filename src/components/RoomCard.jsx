import { formatCurrency } from "../utils/bookingUtils";

function RoomCard({
  room,
  quantity = 0,
  onQuantityChange,
  onSelect,
}) {
  return (
    <div className="room-card">
      <div>
        <h3>{room.name}</h3>

        <p>🛏 {room.beds}</p>

        <p>
          👥 Maximum {room.capacity} guests
        </p>

        <div className="room-facilities">
          {room.facilities.map(
            (facility) => (
              <span key={facility}>
                ✓ {facility}
              </span>
            )
          )}
        </div>
      </div>

      <div className="room-action">
        <h3>
          {formatCurrency(room.price)}
        </h3>

        <small>per night</small>

        <div className="quantity-selector">
          <button
            type="button"
            onClick={() =>
              onQuantityChange(Math.max(0, quantity - 1))
            }
          >
            −
          </button>

          <span>{quantity}</span>

          <button
            type="button"
            onClick={() => onQuantityChange(quantity + 1)}
          >
            +
          </button>
        </div>

        <button
          className="btn btn-primary"
          type="button"
          onClick={() => onSelect(room)}
        >
          {quantity > 0 ? "Room added" : "Add room"}
        </button>
      </div>
    </div>
  );
}

export default RoomCard;