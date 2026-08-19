import { Link } from "react-router-dom";

function EmptyState({
  icon = "🏨",
  title,
  message,
  buttonText = "Explore Hotels",
  buttonLink = "/hotels",
}) {
  return (
    <div className="empty-state">
      <div className="empty-icon">
        {icon}
      </div>

      <h2>{title}</h2>

      <p>{message}</p>

      <Link
        to={buttonLink}
        className="btn btn-primary"
      >
        {buttonText}
      </Link>
    </div>
  );
}

export default EmptyState;