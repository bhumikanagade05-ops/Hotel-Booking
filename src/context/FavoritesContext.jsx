import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");

    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  const addFavorite = (hotel) => {
    setFavorites((prev) => {
      const exists = prev.some(
        (item) => item.id === hotel.id
      );

      if (exists) {
        return prev.filter(
          (item) => item.id !== hotel.id
        );
      }

      return [...prev, hotel];
    });
  };

  const removeFavorite = (id) => {
    setFavorites((prev) =>
      prev.filter((hotel) => hotel.id !== id)
    );
  };

  const isFavorite = (id) => {
    return favorites.some(
      (hotel) => hotel.id === id
    );
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  return useContext(FavoritesContext);
};