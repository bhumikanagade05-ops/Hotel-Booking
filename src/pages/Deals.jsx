import { Link } from "react-router-dom";
import { deals } from "../data/deals";

function Deals() {
  return (
    <section className="deals-page section">
      <div className="container">
        <div className="page-intro">
          <h1>Exclusive Deals</h1>

          <p>
            Discover limited-time offers and save
            on your next stay.
          </p>
        </div>

        <div className="deals-grid">
          {deals.map((deal) => (
            <div
              className="deal-card large"
              key={deal.id}
            >
              <img
                src={`${deal.image}?auto=format&fit=crop&w=1000&q=80`}
                alt={deal.title}
              />

              <div className="deal-overlay">
                <span>
                  Save {deal.discount}
                </span>

                <h2>
                  {deal.title}
                </h2>

                <p>
                  {deal.description}
                </p>

                <Link
                  to="/hotels"
                  className="btn btn-primary"
                >
                  Book Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Deals;