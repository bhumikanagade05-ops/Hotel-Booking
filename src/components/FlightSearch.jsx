import { useState } from "react";
import { getTodayString } from "../utils/bookingUtils";

const FlightSearch = ({ onSearch }) => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();

    onSearch({
      from,
      to,
      date,
      passengers
    });
  };

  const swapLocations = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <form className="flight-search-box" onSubmit={handleSubmit}>
      <div className="flight-input-group">
        <label>From</label>

        <input
          type="text"
          placeholder="Departure City"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
        />
      </div>

      <button
        type="button"
        className="swap-btn"
        onClick={swapLocations}
        title="Swap locations"
      >
        ⇄
      </button>

      <div className="flight-input-group">
        <label>To</label>

        <input
          type="text"
          placeholder="Arrival City"
          value={to}
          onChange={(e) => setTo(e.target.value)}
        />
      </div>

      <div className="flight-input-group">
        <label>Departure Date</label>

        <input
          type="date"
          min={getTodayString()}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <div className="flight-input-group">
        <label>Passengers</label>

        <select
          value={passengers}
          onChange={(e) => setPassengers(Number(e.target.value))}
        >
          {[1, 2, 3, 4, 5, 6].map((number) => (
            <option key={number} value={number}>
              {number} Passenger{number > 1 ? "s" : ""}
            </option>
          ))}
        </select>
      </div>

      <button type="submit" className="flight-search-btn">
        🔍 Search Flights
      </button>
    </form>
  );
};

export default FlightSearch;