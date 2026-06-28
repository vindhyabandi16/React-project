import { Link, NavLink } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

function Navbar() {
    const { theme, toggleTheme } = useAppContext();

    return (
        <nav className="navbar">
            <Link to="/" className="logo">TripNest</Link>

            <div className="nav-links">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/services">Services</NavLink>
                <NavLink to="/destinations">Destinations</NavLink>
                <NavLink to="/bookings">Bookings</NavLink>
                <NavLink to="/contact">Contact</NavLink>
            </div>

            <div className="nav-right">
                <button onClick={toggleTheme}>
                    {theme === "light" ? "Dark" : "Light"}
                </button>
            </div>
        </nav>
    );
}

export default Navbar;