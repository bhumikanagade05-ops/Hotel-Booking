import { useNavigate } from "react-router-dom";
import { useSearch } from "../context/SearchContext";

function DestinationCard({
  destination,
}) {
  const navigate = useNavigate();
  const { searchData, setSearchData } =
    useSearch();

  const handleClick = () => {
    setSearchData({
      ...searchData,
      destination: destination.name,
    });

    navigate("/hotels");
  };

  return (
    <div
      className="destination-card"
      onClick={handleClick}
    >
      <img
        src={destination.image}
        alt={destination.name}
      />

      <div className="destination-overlay">
        <h3>{destination.name}</h3>

        <p>
          {destination.properties}+ properties
        </p>
      </div>
    </div>
  );
}

export default DestinationCard;