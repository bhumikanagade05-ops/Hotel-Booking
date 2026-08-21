import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import { formatCurrency } from "../utils/bookingUtils";

function HotelCard({ hotel }) {
  const {
    addFavorite,
    isFavorite,
  } = useFavorites();

  const discount = Math.round(
    ((hotel.originalPrice - hotel.price) /
      hotel.originalPrice) *
      100
  );

  return (
    <div className="hotel-card">
      <div className="hotel-image">
        <img
          src={`${hotel.images[0]}&auto=format&fit=crop&w=800&q=80`}
          alt={hotel.name}
        />

        <span className="discount-badge">
          {discount}% OFF
        </span>

        <button
          className={`heart-btn ${
            isFavorite(hotel.id)
              ? "active"
              : ""
          }`}
          onClick={() =>
            addFavorite(hotel)
          }
        >
          ♥
        </button>
      </div>

      <div className="hotel-content">
        <div className="hotel-top">
          <div>
            <h3>{hotel.name}</h3>

            <p className="location">
              📍 {hotel.location}
            </p>
          </div>

          <div className="rating-box">
            {hotel.rating}
          </div>
        </div>

        <p className="review-text">
          ⭐ Excellent · {hotel.reviews} reviews
        </p>

        <span className="category-tag">
          {hotel.category}
        </span>

        <div className="amenities">
          {hotel.amenities
            .slice(0, 3)
            .map((amenity) => (
              <span key={amenity}>
                {amenity}
              </span>
            ))}
        </div>

        <div className="hotel-bottom">
          <div>
            <span className="original-price">
              {formatCurrency(
                hotel.originalPrice
              )}
            </span>

            <h3 className="hotel-price">
              {formatCurrency(hotel.price)}
            </h3>

            <small>per night</small>
          </div>

          <Link
            to={`/hotel/${hotel.id}`}
            className="btn btn-primary"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

export default HotelCard;