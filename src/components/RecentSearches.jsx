import { useNavigate } from "react-router-dom";
import { useSearch } from "../context/SearchContext";

function RecentSearches() {
  const navigate = useNavigate();

  const {
    recentSearches,
    setSearchData,
    deleteSearch,
    clearSearches,
  } = useSearch();

  if (recentSearches.length === 0) {
    return null;
  }

  const searchAgain = (search) => {
    setSearchData(search);
    navigate("/hotels");
  };

  return (
    <section className="recent-section section">
      <div className="container">
        <div className="recent-header">
          <div>
            <h2 className="section-title">
              Recent Searches
            </h2>

            <p className="section-subtitle">
              Quickly continue your previous
              hotel searches.
            </p>
          </div>

          <button
            className="btn btn-outline"
            onClick={clearSearches}
          >
            Clear All
          </button>
        </div>

        <div className="recent-searches">
          {recentSearches.map(
            (search) => (
              <div
                className="recent-card"
                key={search.id}
              >
                <div
                  onClick={() =>
                    searchAgain(search)
                  }
                >
                  <h3>
                    📍 {search.destination}
                  </h3>

                  <p>
                    {search.checkIn ||
                      "Any Date"}{" "}
                    →{" "}
                    {search.checkOut ||
                      "Any Date"}
                  </p>

                  <small>
                    👤 {search.guests} Guests
                  </small>
                </div>

                <button
                  onClick={() =>
                    deleteSearch(search.id)
                  }
                >
                  ✕
                </button>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}

export default RecentSearches;