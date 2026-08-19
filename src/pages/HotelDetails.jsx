import { useNavigate, useParams } from "react-router-dom";
import { hotels } from "../data/hotels";

import RoomCard from "../components/RoomCard";
import EmptyState from "../components/EmptyState";

import { useBooking } from "../context/BookingContext";
import { useSearch } from "../context/SearchContext";

function HotelDetails() {
  const { id } = useParams();

  const { createBooking } =
    useBooking();

  const { searchData } =
    useSearch();
  const navigate = useNavigate();

  const hotel = hotels.find(
    (item) =>
      item.id === Number(id)
  );

  if (!hotel) {
    return (
      <section className="section">
        <div className="container">
          <EmptyState
            title="Hotel not found"
            message="The hotel you are looking for does not exist."
          />
        </div>
      </section>
    );
  }

  const selectRoom = (room) => {
    createBooking({
      hotel,
      room,
      searchData,
    });

    navigate("/booking");
  };

  return (
    <section className="hotel-details section">
      <div className="container">
        <div className="details-header">
          <div>
            <span className="category-tag">
              {hotel.category}
            </span>

            <h1>{hotel.name}</h1>

            <p>
              📍 {hotel.location}
            </p>

            <p className="details-rating">
              ⭐ {hotel.rating} ·{" "}
              {hotel.reviews} reviews
            </p>
          </div>
        </div>

        <div className="image-gallery">
          {hotel.images.map(
            (image, index) => (
              <img
                key={index}
                src={`${image}?auto=format&fit=crop&w=1000&q=80`}
                alt={`${hotel.name} ${index}`}
              />
            )
          )}
        </div>

        <div className="details-layout">
          <div className="details-main">
            <div className="details-card card">
              <h2>About this property</h2>

              <p>
                {hotel.description}
              </p>
            </div>

            <div className="details-card card">
              <h2>Amenities</h2>

              <div className="amenities large">
                {hotel.amenities.map(
                  (amenity) => (
                    <span key={amenity}>
                      ✓ {amenity}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="details-card card">
              <h2>Available Rooms</h2>

              <div className="rooms-list">
                {hotel.rooms.map(
                  (room) => (
                    <RoomCard
                      key={room.id}
                      room={room}
                      onSelect={selectRoom}
                    />
                  )
                )}
              </div>
            </div>

            <div className="details-card card">
              <h2>Hotel Policies</h2>

              <p>
                <strong>
                  Check-in:
                </strong>{" "}
                2:00 PM
              </p>

              <p>
                <strong>
                  Check-out:
                </strong>{" "}
                11:00 AM
              </p>

              <p>
                <strong>
                  Cancellation:
                </strong>{" "}
                Free cancellation up to 24 hours
                before check-in.
              </p>
            </div>
          </div>

          <aside className="sticky-booking card">
            <h3>
              Starting from
            </h3>

            <h2>
              ₹{hotel.price.toLocaleString(
                "en-IN"
              )}
            </h2>

            <p>per night</p>

            <button
              className="btn btn-primary"
              onClick={() =>
                document
                  .querySelector(
                    ".rooms-list"
                  )
                  ?.scrollIntoView({
                    behavior: "smooth",
                  })
              }
            >
              Select a Room
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default HotelDetails;
