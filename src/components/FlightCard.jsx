const FlightCard = ({ flight, passengers, onBook }) => {
  const totalPrice = flight.price * passengers;

  return (
    <div className="flight-card">
      <div className="airline-section">
        <div className="airline-logo">
          ✈️
        </div>

        <div>
          <h3>{flight.airline}</h3>
          <p>{flight.code}</p>
        </div>
      </div>

      <div className="flight-route">
        <div className="flight-time">
          <h2>{flight.departure}</h2>
          <p>{flight.fromCode}</p>
          <span>{flight.from}</span>
        </div>

        <div className="flight-duration">
          <span>{flight.duration}</span>

          <div className="route-line">
            <span>●</span>
            <div className="line"></div>
            <span>✈</span>
          </div>

          <p>{flight.stops}</p>
        </div>

        <div className="flight-time">
          <h2>{flight.arrival}</h2>
          <p>{flight.toCode}</p>
          <span>{flight.to}</span>
        </div>
      </div>

      <div className="flight-price-section">
        <p className="old-flight-price">
          ₹{flight.originalPrice.toLocaleString()}
        </p>

        <h2>
          ₹{totalPrice.toLocaleString()}
        </h2>

        <span>
          ₹{flight.price.toLocaleString()} per passenger
        </span>

        <button
          className="book-flight-btn"
          onClick={() => onBook(flight)}
        >
          Select
        </button>

        <small>
          Only {flight.seats} seats left
        </small>
      </div>
    </div>
  );
};

export default FlightCard;