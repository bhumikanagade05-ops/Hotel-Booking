import { useState } from "react";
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
  const [comment, setComment] = useState("");
  const [reviewMessage, setReviewMessage] = useState("");
  const [comments, setComments] = useState(["A lovely stay with thoughtful service and a spotless room."]);
  const [selectedRooms, setSelectedRooms] = useState({});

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

  const updateRoomQuantity = (roomId, quantity) => {
    setSelectedRooms((previous) => {
      const next = { ...previous };
      if (quantity === 0) delete next[roomId];
      else next[roomId] = quantity;
      return next;
    });
  };

  const selectRoom = (room) => {
    const quantity = selectedRooms[room.id] || 1;
    updateRoomQuantity(room.id, quantity);
  };

  const continueToBooking = () => {
    const roomSelections = hotel.rooms
      .filter((room) => selectedRooms[room.id])
      .map((room) => ({ ...room, quantity: selectedRooms[room.id] }));
    if (!roomSelections.length) return;
    createBooking({
      hotel,
      room: roomSelections[0],
      roomSelections,
      searchData,
    });

    navigate("/booking");
  };

  const submitReview = (event) => {
    event.preventDefault();
    if (!comment.trim()) return;
    setComments((previous) => [comment.trim(), ...previous]);
    setReviewMessage("Thanks, your review was added.");
    setComment("");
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
                src={`${image}&auto=format&fit=crop&w=1000&q=80`}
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

            <div className="details-card card hotel-media-grid">
              <div>
                <h2>See the property</h2>
                <div className="hotel-video"><iframe src={hotel.video} title={`${hotel.name} video tour`} allowFullScreen /></div>
              </div>
              <div>
                <h2>Location</h2>
                <iframe className="hotel-map" title={`${hotel.name} map`} src={`https://www.google.com/maps?q=${encodeURIComponent(hotel.coordinates)}&output=embed`} loading="lazy" />
              </div>
            </div>

            <div className="details-card card">
              <h2>Guest reviews</h2>
              <p className="review-text">⭐ {hotel.rating} average from {hotel.reviews} stays</p>
              <div className="review-comments">{comments.map((item, index) => <p key={`${item}-${index}`}>&ldquo;{item}&rdquo;</p>)}</div>
              <form className="review-form" onSubmit={submitReview}>
                <textarea value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Share a comment about this hotel" rows="3" maxLength="400" />
                <button className="btn btn-outline" type="submit">Post review</button>
              </form>
              {reviewMessage && <p className="form-success" role="status">{reviewMessage}</p>}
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
                      quantity={selectedRooms[room.id] || 0}
                      onQuantityChange={(quantity) => updateRoomQuantity(room.id, quantity)}
                      onSelect={selectRoom}
                    />
                  )
                )}
              </div>
              <div className="room-selection-footer">
                <span>{Object.values(selectedRooms).reduce((total, quantity) => total + quantity, 0)} room(s) selected</span>
                <button className="btn btn-primary" type="button" disabled={!Object.keys(selectedRooms).length} onClick={continueToBooking}>Continue with selected rooms</button>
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
