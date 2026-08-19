import { useState } from "react";
import { formatCurrency } from "../utils/bookingUtils";

function RoomCard({
  room,
  onSelect,
}) {
  const [quantity, setQuantity] =
    useState(1);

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
            onClick={() =>
              setQuantity(
                Math.max(
                  1,
                  quantity - 1
                )
              )
            }
          >
            −
          </button>

          <span>{quantity}</span>

          <button
            onClick={() =>
              setQuantity(
                quantity + 1
              )
            }
          >
            +
          </button>
        </div>

        <button
          className="btn btn-primary"
          onClick={() =>
            onSelect({
              ...room,
              quantity,
            })
          }
        >
          Select Room
        </button>
      </div>
    </div>
  );
}

export default RoomCard;