import { Link } from "react-router-dom";

function DestinationCard({ destination }) {
    return(
        <div className="destination-card">
            <img src={destination.image} alt={destination.name} />

            <div className="card-content">
                <h3>{destination.name}</h3>
                <p>{destination.description}</p>

                <div className="card-details">
                    <span>{destination.category}</span>
                    <span>₹{destination.price}</span>
                    <span>{destination.days}</span>
                </div>

                <Link to={`/destinations/${destination.id}`} className="details-btn">
                View Details
                </Link>
            </div>
        </div>
    );
}

export default DestinationCard;