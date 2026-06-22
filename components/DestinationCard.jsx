import { Link } from "react-router-dom";

const DestinationCard = ({ destination }) => {
  return (
    <div className="card">
      <h3>{destination.name}</h3>

      <p>{destination.country}</p>

      <Link
        to={`/destination/${destination.id}`}
      >
        View Details
      </Link>
    </div>
  );
};

export default DestinationCard;