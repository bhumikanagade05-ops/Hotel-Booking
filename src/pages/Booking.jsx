import { useState } from "react";
import { useNavigate } from "react-router-dom";

import BookingSummary from "../components/BookingSummary";
import EmptyState from "../components/EmptyState";

import { useBooking } from "../context/BookingContext";

import {
  calculateBookingPrice,
  calculateNights,
} from "../utils/bookingUtils";

function Booking() {
  const navigate = useNavigate();

  const { bookingData, setBookingData } =
    useBooking();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    country: "India",
  });

  if (!bookingData) {
    return (
      <section className="section">
        <div className="container">
          <EmptyState
            icon="🛏"
            title="No room selected"
            message="Please select a hotel room before booking."
          />
        </div>
      </section>
    );
  }

  const {
    hotel,
    room,
    roomSelections = [room],
    searchData,
  } = bookingData;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.fullName.trim() ||
      !form.email.trim() ||
      !form.phone.trim()
    ) {
      alert(
        "Please fill in all required fields."
      );

      return;
    }

    if (!form.email.includes("@")) {
      alert(
        "Please enter a valid email address."
      );

      return;
    }

    const nights = calculateNights(
      searchData.checkIn,
      searchData.checkOut
    );

    const pricing = roomSelections.reduce((total, selectedRoom) => {
      const roomPricing = calculateBookingPrice({ roomPrice: selectedRoom.price, nights, rooms: selectedRoom.quantity || 1 });
      return { subtotal: total.subtotal + roomPricing.subtotal, taxes: total.taxes + roomPricing.taxes, serviceFee: 500, total: total.total + roomPricing.total - 500 };
    }, { subtotal: 0, taxes: 0, serviceFee: 500, total: 500 });

    // Prepare complete booking information.
    // This is NOT saved permanently yet.
    // It will be saved after payment.
    const updatedBooking = {
      ...bookingData,

      guest: form,

      nights,

      rooms: roomSelections.reduce((total, selectedRoom) => total + (selectedRoom.quantity || 1), 0),

      subtotal: pricing.subtotal,
      taxes: pricing.taxes,
      serviceFee: pricing.serviceFee,
      total: pricing.total,
    };

    // Save updated guest and pricing information
    // temporarily in BookingContext.
    setBookingData(updatedBooking);

    // Move to payment page
    navigate("/payment");
  };

  return (
    <section className="booking-page section">
      <div className="container booking-layout">

        <form
          className="guest-form card"
          onSubmit={handleSubmit}
        >
          <h1>Guest Details</h1>

          <p className="booking-form-subtitle">
            Please enter your details to
            continue to payment.
          </p>

          <div className="form-group">
            <label>
              Full Name *
            </label>

            <input
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label>
              Email Address *
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="example@email.com"
            />
          </div>

          <div className="form-group">
            <label>
              Phone Number *
            </label>

            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
            />
          </div>

          <div className="form-group">
            <label>
              Country
            </label>

            <select
              name="country"
              value={form.country}
              onChange={handleChange}
            >
              <option>India</option>
              <option>United States</option>
              <option>United Kingdom</option>
              <option>UAE</option>
              <option>Other</option>
            </select>
          </div>

          <button
            className="btn btn-primary confirm-btn"
            type="submit"
          >
            Proceed to Payment →
          </button>

        </form>

        <BookingSummary
          hotel={hotel}
          room={room}
          roomSelections={roomSelections}
          searchData={searchData}
        />

      </div>
    </section>
  );
}

export default Booking;