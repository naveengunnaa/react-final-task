import { useReducer, useState } from "react";
import { bookingReducer } from "../reducers/bookingReducer";

function Bookings() {
  const [formData, setFormData] = useState({
    name: "",
    destination: "",
    date: "",
    travelers: "",
  });

  const [bookings, dispatch] = useReducer(
    bookingReducer,
    []
  );

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.destination ||
      !formData.date ||
      !formData.travelers
    ) {
      alert("Please fill all fields");
      return;
    }

    dispatch({
      type: "ADD",
      payload: {
        id: Date.now(),
        ...formData,
      },
    });

    alert("Booking Successful ✈️");

    setFormData({
      name: "",
      destination: "",
      date: "",
      travelers: "",
    });
  };

  return (
    <div className="booking-page">
      <div className="booking-container">

        <div className="booking-left">
          <h1>✈️ Book Your Dream Trip</h1>

          <p>
            Discover amazing destinations around
            the world with affordable travel
            packages and premium experiences.
          </p>

          <img
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828"
            alt="Travel"
          />
        </div>

        <div className="booking-right">
          <h2>Travel Booking Form</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
            />

            <select
              name="destination"
              value={formData.destination}
              onChange={handleChange}
            >
              <option value="">
                Select Destination
              </option>

              <option>Paris</option>
              <option>Dubai</option>
              <option>Singapore</option>
              <option>London</option>
              <option>Maldives</option>
            </select>

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
            />

            <input
              type="number"
              name="travelers"
              placeholder="Number of Travelers"
              value={formData.travelers}
              onChange={handleChange}
            />

            <button type="submit">
              Confirm Booking
            </button>
          </form>
        </div>

      </div>

      <div className="booking-list">
        <h2>My Bookings</h2>

        {bookings.length === 0 ? (
          <h3>No Bookings Yet</h3>
        ) : (
          bookings.map((booking) => (
            <div
              key={booking.id}
              className="booking-card"
            >
              <h3>{booking.destination}</h3>

              <p>
                👤 {booking.name}
              </p>

              <p>
                📅 {booking.date}
              </p>

              <p>
                👥 {booking.travelers} Travelers
              </p>

              <button
                onClick={() =>
                  dispatch({
                    type: "DELETE",
                    payload: booking.id,
                  })
                }
              >
                Cancel Booking
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Bookings;