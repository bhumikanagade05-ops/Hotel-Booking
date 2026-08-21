import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSearch } from "../context/SearchContext";
import { getTodayString } from "../utils/bookingUtils";

function SearchBox() {
  const navigate = useNavigate();

  const {
    searchData,
    setSearchData,
    saveSearch,
  } = useSearch();

  const [formData, setFormData] =
    useState(searchData);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]:
        name === "guests" ||
        name === "rooms"
          ? Number(value)
          : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.checkIn || !formData.checkOut || formData.checkOut <= formData.checkIn) {
      return;
    }

    setSearchData(formData);
    saveSearch(formData);

    navigate("/hotels");
  };

  return (
    <form
      className="search-box"
      onSubmit={handleSubmit}
    >
      <div className="search-field">
        <label>📍 Destination</label>

        <input
          type="text"
          name="destination"
          placeholder="Where are you going?"
          value={formData.destination}
          onChange={handleChange}
        />
      </div>

      <div className="search-field">
        <label>📅 Check In</label>

        <input
          type="date"
          name="checkIn"
          min={getTodayString()}
          value={formData.checkIn}
          onChange={handleChange}
        />
      </div>

      <div className="search-field">
        <label>📅 Check Out</label>

        <input
          type="date"
          name="checkOut"
          min={formData.checkIn || getTodayString()}
          value={formData.checkOut}
          onChange={handleChange}
        />
      </div>

      <div className="search-field small-field">
        <label>👤 Guests</label>

        <select
          name="guests"
          value={formData.guests}
          onChange={handleChange}
        >
          {[1, 2, 3, 4, 5, 6].map(
            (number) => (
              <option
                key={number}
                value={number}
              >
                {number}
              </option>
            )
          )}
        </select>
      </div>

      <div className="search-field small-field">
        <label>🛏 Rooms</label>

        <select
          name="rooms"
          value={formData.rooms}
          onChange={handleChange}
        >
          {[1, 2, 3, 4].map(
            (number) => (
              <option
                key={number}
                value={number}
              >
                {number}
              </option>
            )
          )}
        </select>
      </div>

      <button
        type="submit"
        className="search-button"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBox;