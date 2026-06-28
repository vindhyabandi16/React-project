import { useSearchParams } from "react-router-dom";
import { destinations } from "../data/destinations";
import DestinationCard from "../components/DestinationCard";

function Destinations() {
    const [searchParams, setSearchParams] = useSearchParams();

    const category = searchParams.get("category") || "All";
    const page = Number(searchParams.get("page")) || 1;

    const itemsPerPage = 3;

    const filteredDestinations =
    category === "All"
    ? destinations
    : destinations.filter((item) => item.category === category);

    const startIndex = (page - 1) *itemsPerPage;
    const currentDestinations = filteredDestinations.slice(
        startIndex,
        startIndex + itemsPerPage
    );

    const totalPages = Math.ceil(filteredDestinations.length / itemsPerPage);

    function handleCategoryChange(selectedCategory) {
        setSearchParams({ category: selectedCategory, page: 1});
    }

    function handlePageChange(newPage) {
        setSearchParams({ category, page: newPage });
    }

    return (
        <section className="page">
            <h1>Popular Destinations</h1>
            <p>Discover beautiful travel destinations, compare packages, and choose the perfect place for your next holiday with TripNest.</p>

            <div className="filter-buttons">
                {["All", "Beach", "Mountain", "Heritage", "Nature"].map((item) => (
                    <button
                    key={item}
                    onClick={() => handleCategoryChange(item)}
                    className={category === item ? "active-filter" : ""}>

                        {item}
                    </button>
                ))}
            </div>

            {currentDestinations.length > 0 ? (
                <div className="destination-grid">
                    {currentDestinations.map((destination) => (
                        <DestinationCard
                        key={destination.id}
                        destination={destination} />
                    ))}
                </div>
            ) : (
                <p>No destinations found.</p>
            )}

            <div className="pagination">
                <button
                    disabled={page === 1}
                    onClick={() => handlePageChange(page-1)} >
                    Previous
                </button>

                <span>
                    Page {page} of {totalPages}
                </span>

                <button
                disabled={page === totalPages}
                onClick={() => handlePageChange(page + 1)} >
                    Next
                </button>
            </div>
        </section>
    );
}

export default Destinations;