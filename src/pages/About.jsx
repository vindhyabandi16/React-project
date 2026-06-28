function About() {
    return(
        <section className="page">
            <h1>About TripNest</h1>
            <p>
                TripNest is a travel booking website.
                It helps users explore destinations, view package details, and manage their bookings.
            </p>

            <div className="info-grid">
                <div>
                    <h3>Easy Booking</h3>
                    <p>Simple and user-friendly booking forms.</p>
                </div>

                <div>
                    <h3>Best Packages</h3>
                    <p>Affordable travel packages for different locations.</p>
                </div>

                <div>
                    <h3>Responsive Design</h3>
                    <p>Works properly on desktop, tablet, and mobile screens.</p>
                </div>
            </div>
        </section>
    );
}

export default About;