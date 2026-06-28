import { useParams, Link } from "react-router-dom";
import { destinations } from "../data/destinations";

function DestinationDetails() {
    const { id } = useParams();

    const destination = destinations.find((item) => item.id === Number(id));

    if (!destination) {
        return (
            <section className="page">
                <h1>Destination Not Found</h1>
                <Link to="/destinations">Back to Destinations</Link>
            </section>
        );
    }

    return(
        <section className="page details-page">
            <img src={destination.image} alt={destination.name} />

            <div>
                <h1>{destination.name}</h1>
                <p>{destination.description}</p>
                <h3>Category: {destination.category}</h3>
                <h3>Price: ₹{destination.price}</h3>
                <h3>Duration: {destination.days} Days</h3>

                <Link to="/bookings" className="primary-btn">
                Book Now
                </Link>
            </div>
        </section>
    );
}

export default DestinationDetails;