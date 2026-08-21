import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { getTodayString } from "../utils/bookingUtils";

const SearchContext = createContext();

export const SearchProvider = ({ children }) => {
  const [searchData, setSearchData] = useState({
    destination: "",
    checkIn: getTodayString(),
    checkOut: getTodayString(),
    guests: 2,
    rooms: 1,
    category: "All Hotels",
  });

  const [recentSearches, setRecentSearches] = useState(() => {
    const saved = localStorage.getItem("recentSearches");

    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "recentSearches",
      JSON.stringify(recentSearches)
    );
  }, [recentSearches]);

  const saveSearch = (search) => {
    const newSearch = {
      ...search,
      id: Date.now(),
    };

    setRecentSearches((prev) => {
      const filtered = prev.filter(
        (item) =>
          item.destination.toLowerCase() !==
          search.destination.toLowerCase()
      );

      return [
        newSearch,
        ...filtered,
      ].slice(0, 5);
    });
  };

  const deleteSearch = (id) => {
    setRecentSearches((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  const clearSearches = () => {
    setRecentSearches([]);
  };

  return (
    <SearchContext.Provider
      value={{
        searchData,
        setSearchData,
        recentSearches,
        saveSearch,
        deleteSearch,
        clearSearches,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = () => {
  return useContext(SearchContext);
};