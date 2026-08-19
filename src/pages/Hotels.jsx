import {
  useMemo,
  useState,
} from "react";

import { useLocation } from "react-router-dom";

import { hotels } from "../data/hotels";

import HotelCard from "../components/HotelCard";
import HotelFilters from "../components/HotelFilters";
import SearchBox from "../components/SearchBox";
import EmptyState from "../components/EmptyState";

import { useSearch } from "../context/SearchContext";

function Hotels() {
  const { searchData } = useSearch();

  const location = useLocation();

  const params = new URLSearchParams(
    location.search
  );

  const categoryParam =
    params.get("category");

  const [filters, setFilters] =
    useState({
      maxPrice: 20000,
      minRating: 0,
      propertyType: "All",
      amenities: [],
      sortBy: "recommended",
    });

  const filteredHotels = useMemo(() => {
    let result = [...hotels];

    const destination =
      searchData.destination?.toLowerCase();

    if (destination) {
      result = result.filter(
        (hotel) =>
          hotel.city
            .toLowerCase()
            .includes(destination) ||
          hotel.location
            .toLowerCase()
            .includes(destination)
      );
    }

    const activeCategory =
      categoryParam ||
      searchData.category;

    if (
      activeCategory &&
      activeCategory !== "All Hotels"
    ) {
      result = result.filter(
        (hotel) =>
          hotel.category ===
          activeCategory
      );
    }

    result = result.filter(
      (hotel) =>
        hotel.price <=
          filters.maxPrice &&
        hotel.rating * 2 >=
          filters.minRating &&
        (filters.propertyType ===
          "All" ||
          hotel.propertyType ===
            filters.propertyType) &&
        filters.amenities.every(
          (amenity) =>
            hotel.amenities.includes(
              amenity
            )
        )
    );

    switch (filters.sortBy) {
      case "low":
        result.sort(
          (a, b) =>
            a.price - b.price
        );
        break;

      case "high":
        result.sort(
          (a, b) =>
            b.price - a.price
        );
        break;

      case "rating":
        result.sort(
          (a, b) =>
            b.rating - a.rating
        );
        break;

      case "popular":
        result.sort(
          (a, b) =>
            b.reviews - a.reviews
        );
        break;

      default:
        result.sort(
          (a, b) =>
            b.rating +
            b.reviews / 10000 -
            (a.rating +
              a.reviews / 10000)
        );
    }

    return result;
  }, [
    filters,
    searchData,
    categoryParam,
  ]);

  return (
    <section className="hotels-page section">
      <div className="container">
        <div className="hotels-search">
          <SearchBox />
        </div>

        <div className="hotels-heading">
          <div>
            <h1>
              {searchData.destination
                ? `Hotels in ${searchData.destination}`
                : "Explore Hotels"}
            </h1>

            <p>
              {filteredHotels.length} properties
              found
            </p>
          </div>

          <select
            value={filters.sortBy}
            onChange={(e) =>
              setFilters({
                ...filters,
                sortBy: e.target.value,
              })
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

            <option value="rating">
              Highest Rating
            </option>

            <option value="popular">
              Most Popular
            </option>
          </select>
        </div>

        <div className="hotels-layout">
          <HotelFilters
            filters={filters}
            setFilters={setFilters}
          />

          <div className="hotel-list">
            {filteredHotels.length > 0 ? (
              filteredHotels.map(
                (hotel) => (
                  <HotelCard
                    key={hotel.id}
                    hotel={hotel}
                  />
                )
              )
            ) : (
              <EmptyState
                icon="🔎"
                title="No hotels found"
                message="Try changing your filters or search destination."
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hotels;