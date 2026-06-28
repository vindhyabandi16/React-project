import { useReducer, useRef, useState } from "react";

const initialBookings = [
    {
        id: 1,
        name: "Vindhya",
        desttination: "Meghalaya",
        date: "2026-08-16",
        status: "Pending",
    },
];

function bookingReducer(state, action) {
    switch (action.type) {
        case "ADD_BOOKING":
            return [...state, action.payload];

            case "DELETE_BOOKING":
                return state.filter((booking) => booking.id !== action.payload);
 
                case "UPDATE_STATUS":
                    return state.map((booking) =>
                    booking.id === action.payload
                    ? {
                        ...booking,
                        status: booking.status === "Pending" ? "Confirmed" : "Pending",
                    }
                    : booking
                    );

                    default:
                        return state;
            }
}

function Bookings() {
    const [bookings, dispatch] = useReducer(bookingReducer, initialBookings);

    const [formData, setFormData] = useState({
        name: "",
        destination: "",
        date: "",
    });

    const [errors, setErrors] = useState({});
    const nameInputRef = useRef(null);

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value,
        });
    }

    function validateForm() {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!formData.destination.trim()) {
            newErrors.destination = "Destination is required";
        }

        if(!formData.date) {
            newErrors.date = "Travel date is required";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    }

    function handleSubmit(event) {
        event.preventDefault();

        if(!validateForm()) {
            return;
        }

        const newBooking = {
            id: Date.now(),
            name: formData.name,
            destination: formData.destination,
            date: formData.date,
            status: "Pending",
        };

        dispatch({ type: "ADD_BOOKING", payload: newBooking });

        setFormData({
            name: "",
            destination: "",
            date: "",
        });

        nameInputRef.current.focus();
    }
    return(
        <section className="page">
            <h1>Manage Bookings</h1>
            <p>Enter Your details here.</p>

            <form className="booking-form" onSubmit={handleSubmit}>
                <div>
                    <label>Customer Name</label>
                    <input
                    ref={nameInputRef}
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter customer name"
                    />
                    {errors.name && <small>{errors.name}</small>}
                </div>

                <div>
                    <label>Destination</label>
                    <input
                    type="text"
                    name="destination"
                    value={formData.destination}
                    onChange={handleChange}
                    placeholder="Enter destination"
                    />
                    {errors.destination && <small>{errors.destination}</small>}
                </div>

                <div>
                    <label>Travel Date</label>
                    <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    />
                    {errors.date && <small>{errors.date}</small>}
                </div>

                <button type="submit">Add Booking</button>
            </form>

            <div className="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Destination</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {bookings.map((booking) => (
                            <tr key={booking.id}>
                                <td>{booking.name}</td>
                                <td>{booking.destination}</td>
                                <td>{booking.date}</td>
                                <td>{booking.status}</td>
                                <td>
                                    <button
                                    className="small-btn"
                                    onClick={() =>
                                        dispatch({
                                            type: "UPDATE_STATUS",
                                            payload: booking.id,
                                        })
                                    }
                                    >
                                        Update
                                    </button>

                                    <button
                                    className="delete-btn"
                                    onClick={() =>
                                        dispatch({
                                            type: "DELETE_BOOKING",
                                            payload: booking.id,
                                        })
                                    }
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {bookings.length === 0 && <p>No bookings available.</p>}

        </section>
    );
}

export default Bookings;