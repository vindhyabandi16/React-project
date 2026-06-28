import { useEffect } from "react";
import { Link } from "react-router-dom";
import useFetchData from "../hooks/useFetchData";


function Home() {
    const { data, loading, error } = useFetchData(
        "https://jsonplaceholder.typicode.com/users"
    );

    useEffect(() => {
        document.title = "TripNest | Home";
    }, []);

    return(
        <section className="hero">
            <div className="hero-content">
                <h1>Plan Your Perfect Trip With TripNest</h1>
                <p>
                    Book flights, hotels, cabs, and holiday packages with a smooth and modern travel booking experience.
                </p>

                <Link to="/destinations" className="primary-btn">
                Explore Destinations
                </Link>
            </div>

            <div className="api-section">
                <h2>Our Travel Agents</h2>

                {loading && <p>Loading agents...</p>}
                {error && <p className="error">{error}</p>}

                <div className="agent-list">
                    {data.slice(0, 3).map((agent) => (
                        <div className="agent-card" key={agent.id}>
                            <h3>{agent.name}</h3>
                            <p>{agent.email}</p>
                            <p>{agent.phone}</p>
                            </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Home;