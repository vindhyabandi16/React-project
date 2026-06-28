import { Routes, Route } from "react-router-dom";
import { useAppContext } from "./context/AppContext";
import heroImage from "./assets/images/hero.jpg";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import FlightBooking from "./pages/FlightBooking";
import HotelBooking from "./pages/HotelBooking";
import CabBooking from "./pages/CabBooking";
import Destinations from "./pages/Destinations";
import DestinationDetails from "./pages/DestinationDetails";
import Bookings from "./pages/Bookings";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function App() {
  const { theme } = useAppContext();
  
  return (
    <div className={`app ${theme}`}
    style={{ backgroundImage: `url(${heroImage})`}}
    >
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />

          <Route path="/services" element={<Services />}>
          <Route path="flights" element={<FlightBooking />} />
          <Route path="hotels" element={<HotelBooking />} />
          <Route path="cabs" element={<CabBooking />} />
          </Route> 

          <Route path="/destinations" element={<Destinations />} />
          <Route path="/destinations/:id" element={<DestinationDetails />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;