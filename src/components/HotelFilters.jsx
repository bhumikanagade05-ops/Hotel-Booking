function HotelFilters({
  filters,
  setFilters,
}) {
  const updateFilter = (
    name,
    value
  ) => {
    setFilters({
      ...filters,
      [name]: value,
    });
  };

  const toggleAmenity = (amenity) => {
    const exists =
      filters.amenities.includes(amenity);

    updateFilter(
      "amenities",
      exists
        ? filters.amenities.filter(
            (item) =>
              item !== amenity
          )
        : [
            ...filters.amenities,
            amenity,
          ]
    );
  };

  return (
    <aside className="filters">
      <h3>Filters</h3>

      <div className="filter-group">
        <label>
          Maximum Price: ₹
          {filters.maxPrice}
        </label>

        <input
          type="range"
          min="1000"
          max="20000"
          step="500"
          value={filters.maxPrice}
          onChange={(e) =>
            updateFilter(
              "maxPrice",
              Number(e.target.value)
            )
          }
        />
      </div>

      <div className="filter-group">
        <h4>Guest Rating</h4>

        {[9, 8, 7, 6].map((rating) => (
          <label key={rating}>
            <input
              type="radio"
              name="rating"
              checked={
                filters.minRating ===
                rating
              }
              onChange={() =>
                updateFilter(
                  "minRating",
                  rating
                )
              }
            />

            {rating}+ Rating
          </label>
        ))}

        <label>
          <input
            type="radio"
            name="rating"
            checked={
              filters.minRating === 0
            }
            onChange={() =>
              updateFilter(
                "minRating",
                0
              )
            }
          />

          All Ratings
        </label>
      </div>

      <div className="filter-group">
        <h4>Property Type</h4>

        {[
          "Hotel",
          "Resort",
          "Villa",
          "Apartment",
        ].map((type) => (
          <label key={type}>
            <input
              type="radio"
              name="propertyType"
              checked={
                filters.propertyType ===
                type
              }
              onChange={() =>
                updateFilter(
                  "propertyType",
                  type
                )
              }
            />

            {type}
          </label>
        ))}

        <label>
          <input
            type="radio"
            name="propertyType"
            checked={
              filters.propertyType ===
              "All"
            }
            onChange={() =>
              updateFilter(
                "propertyType",
                "All"
              )
            }
          />

          All Types
        </label>
      </div>

      <div className="filter-group">
        <h4>Amenities</h4>

        {[
          "Free WiFi",
          "Swimming Pool",
          "Breakfast",
          "Parking",
          "Air Conditioning",
        ].map((amenity) => (
          <label key={amenity}>
            <input
              type="checkbox"
              checked={filters.amenities.includes(
                amenity
              )}
              onChange={() =>
                toggleAmenity(
                  amenity
                )
              }
            />

            {amenity}
          </label>
        ))}
      </div>
    </aside>
  );
}

export default HotelFilters;