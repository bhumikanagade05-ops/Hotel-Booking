import { useFavorites } from "../context/FavoritesContext";

import HotelCard from "../components/HotelCard";
import EmptyState from "../components/EmptyState";

function Favorites() {
  const { favorites } =
    useFavorites();

  return (
    <section className="favorites-page section">
      <div className="container">
        <h1 className="section-title">
          Your Favorite Hotels
        </h1>

        {favorites.length === 0 ? (
          <EmptyState
            icon="♥"
            title="No favorites yet"
            message="Save hotels you love and they will appear here."
          />
        ) : (
          <div className="hotel-grid">
            {favorites.map(
              (hotel) => (
                <HotelCard
                  key={hotel.id}
                  hotel={hotel}
                />
              )
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default Favorites;