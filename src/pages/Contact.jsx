import { useState } from "react";

function Contact() {
const [contactData, setContactData] = useState({
    name: "",
    email: "",
    message: "",
});

const [submitted, setSubmitted] = useState(false);

function handleChange(event) {
    const { name, value } = event.target;

    setContactData({
        ...contactData,
        [name]: value,
    });
}

function handleSubmit(event) {
    event.preventDefault();

    if(
        !contactData.name.trim() ||
        !contactData.email.trim() ||
        !contactData.message.trim()
    ) {
        alaert("Please fill all fields");
        return;
    }

    setSubmitted(true);

    setContactData({
        name: "",
        email: "",
        message: "",
    });
}

return (
    <section className="page">
        <h1>Contact Us</h1>
        <p>Send your travel queries to our support team.</p>

        <form className="booking-form" onSubmit={handleSubmit}>
            <div>
                <label>Name</label>
                <input
                type="text"
                name="name"
                value={contactData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                />
            </div>

            <div>
                <label>Email</label>
                <input
                type="email"
                name="email"
                value={contactData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                />
            </div>

            <div>
                <label>Message</label>
                <textarea
                name="message"
                value={contactData.message}
                onChange={handleChange}
                placeholder="Enter your message"
                ></textarea>
            </div>

            <button type="submit">Submit</button>
        </form>

        {submitted && (
            <p className="success-message">
                Thank you! Your message has been submitted successfully.
            </p>
        )}
    </section>
);
}

export default Contact;