import SearchBox from "../components/SearchBox";
import DestinationCard from "../components/DestinationCard";
import RecentSearches from "../components/RecentSearches";
import HotelCard from "../components/HotelCard";

import {
  destinations,
} from "../data/destinations";

import { hotels } from "../data/hotels";
import { deals } from "../data/deals";

import { Link } from "react-router-dom";

function Home() {
  const categories = [
    "All Hotels",
    "Luxury",
    "Budget",
    "Resorts",
    "Villas",
    "Apartments",
    "Beach Hotels",
    "Business Hotels",
  ];

  return (
    <>
      <section className="hero">
        <div className="hero-overlay"></div>

        <div className="container hero-content">
          <span className="hero-badge">
            ✦ Discover your next journey
          </span>

          <h1>
            Find Your Perfect
            <span> Stay</span>
          </h1>

          <p>
            Discover amazing hotels,
            beautiful resorts and unforgettable
            travel experiences.
          </p>

          <SearchBox />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">
            Popular Destinations
          </h2>

          <p className="section-subtitle">
            Explore the most loved destinations
            for your next journey.
          </p>

          <div className="destinations-grid">
            {destinations.map(
              (destination) => (
                <DestinationCard
                  key={destination.id}
                  destination={destination}
                />
              )
            )}
          </div>
        </div>
      </section>

      <section className="section categories-section">
        <div className="container">
          <h2 className="section-title">
            Find the Stay You Love
          </h2>

          <div className="category-list">
            {categories.map((category) => (
              <Link
                key={category}
                to={`/hotels?category=${encodeURIComponent(
                  category
                )}`}
                className="category-btn"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">
            Special Deals
          </h2>

          <div className="deals-grid">
            {deals.map((deal) => (
              <div
                className="deal-card"
                key={deal.id}
              >
                <img
                  src={`${deal.image}?auto=format&fit=crop&w=800&q=80`}
                  alt={deal.title}
                />

                <div className="deal-overlay">
                  <span>{deal.discount}</span>

                  <h3>{deal.title}</h3>

                  <p>
                    {deal.description}
                  </p>

                  <Link
                    to="/deals"
                    className="btn btn-primary"
                  >
                    Explore Deal
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section featured-hotels">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">
                Featured Hotels
              </h2>

              <p className="section-subtitle">
                Handpicked stays for an amazing
                travel experience.
              </p>
            </div>

            <Link
              to="/hotels"
              className="btn btn-outline"
            >
              View All
            </Link>
          </div>

          <div className="hotel-grid">
            {hotels
              .slice(0, 6)
              .map((hotel) => (
                <HotelCard
                  key={hotel.id}
                  hotel={hotel}
                />
              ))}
          </div>
        </div>
      </section>

      <RecentSearches />
    </>
  );
}

export default Home;