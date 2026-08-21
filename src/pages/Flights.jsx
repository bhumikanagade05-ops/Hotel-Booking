import { useMemo, useState } from "react";
import FlightSearch from "../components/FlightSearch";
import FlightCard from "../components/FlightCard";
import { flights } from "../data/flights";
import { useAuth } from "../context/AuthContext";
import "../styles/Flights.css";

const Flights = () => {
  const [searchData, setSearchData] = useState({
    from: "",
    to: "",
    date: "",
    passengers: 1
  });

  const [tripType, setTripType] = useState("oneway");
  const [sortBy, setSortBy] = useState("recommended");
  const [searched, setSearched] = useState(false);
  const [message, setMessage] = useState("");
  const { user } = useAuth();

  const handleSearch = (data) => {
    setSearchData(data);
    setSearched(true);

    localStorage.setItem(
      "flightRecentSearch",
      JSON.stringify(data)
    );

    setMessage("Flights updated successfully!");

    setTimeout(() => {
      setMessage("");
    }, 2500);
  };

  const filteredFlights = useMemo(() => {
    let result = [...flights];

    if (searchData.from.trim()) {
      result = result.filter((flight) =>
        flight.from
          .toLowerCase()
          .includes(searchData.from.toLowerCase())
      );
    }

    if (searchData.to.trim()) {
      result = result.filter((flight) =>
        flight.to
          .toLowerCase()
          .includes(searchData.to.toLowerCase())
      );
    }

    if (sortBy === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sortBy === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sortBy === "seats") {
      result.sort((a, b) => b.seats - a.seats);
    }

    return result;
  }, [searchData, sortBy]);

  const handleBookFlight = (flight) => {
    const flightBooking = {
      bookingId: `FLT-${Date.now()}`,
      flight,
      passengers: searchData.passengers,
      date: searchData.date || "Not selected",
      tripType,
      totalAmount: flight.price * searchData.passengers,
      bookedAt: new Date().toLocaleString()
    };

    const existingBookings = JSON.parse(
      localStorage.getItem("flightBookings") || "[]"
    );

    flightBooking.userId = user?.id || null;

    localStorage.setItem(
      "flightBookings",
      JSON.stringify([...existingBookings, flightBooking])
    );

    setMessage(
      `${flight.airline} flight selected successfully!`
    );

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  return (
    <div className="flights-page">

      {message && (
        <div className="flight-toast">
          ✓ {message}
        </div>
      )}

      <section className="flights-hero">
        <div className="flights-overlay">
          <div className="flights-hero-content">
            <span className="flight-tag">
              ✈ Explore the World
            </span>

            <h1>
              Find Your Perfect Flight
            </h1>

            <p>
              Compare flights, choose your journey and
              travel to your favorite destination.
            </p>
          </div>
        </div>
      </section>

      <main className="flights-container">

        <div className="trip-tabs">
          <button
            className={tripType === "oneway" ? "active" : ""}
            onClick={() => setTripType("oneway")}
          >
            One Way
          </button>

          <button
            className={tripType === "roundtrip" ? "active" : ""}
            onClick={() => setTripType("roundtrip")}
          >
            Round Trip
          </button>
        </div>

        <FlightSearch onSearch={handleSearch} />

        <section className="flight-results-header">

          <div>
            <h2>
              {searched
                ? "Available Flights"
                : "Popular Flights"}
            </h2>

            <p>
              {filteredFlights.length} flights available
            </p>
          </div>

          <div className="flight-sort">
            <label>Sort by:</label>

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value)
              }
            >
              <option value="recommended">
                Recommended
              </option>

              <option value="low">
                Price: Low to High
              </option>

              <option value="high">
                Price: High to Low
              </option>

              <option value="seats">
                Most Seats Available
              </option>
            </select>
          </div>

        </section>

        {filteredFlights.length > 0 ? (
          <div className="flights-list">
            {filteredFlights.map((flight) => (
              <FlightCard
                key={flight.id}
                flight={flight}
                passengers={searchData.passengers}
                onBook={handleBookFlight}
              />
            ))}
          </div>
        ) : (
          <div className="no-flights">
            <div>✈️</div>

            <h2>No Flights Found</h2>

            <p>
              Try changing your departure or destination.
            </p>
          </div>
        )}

      </main>
    </div>
  );
};

export default Flights;