import { useNavigate } from "react-router-dom";

function BackButton() {
  const navigate = useNavigate();

  return (
    <button className="back-button" type="button" onClick={() => navigate(-1)}>
      <span aria-hidden="true">←</span> Back
    </button>
  );
}

export default BackButton;
