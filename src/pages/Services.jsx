import { NavLink, Outlet } from "react-router-dom";

function Services() {
    return (
        <section className="page">
            <h1>Our Services</h1>
            <p>
                TripNest provides multiple travel services for a complete trip planning experience.
            </p>

            <div className="service-tabs">
                <NavLink to="flights">Flight Booking</NavLink>
                <NavLink to="hotels">Hotel Booking</NavLink>
                <NavLink to="cabs">Cab Booking</NavLink>
            </div>

            <Outlet />
        </section>
    );
}

export default Services;