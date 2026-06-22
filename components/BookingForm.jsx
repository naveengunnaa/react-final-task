import { useState } from "react";

const BookingForm = ({ onAdd }) => {
  const [place, setPlace] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !place) {
      alert("All fields required");
      return;
    }

    onAdd({
      id: Date.now(),
      name,
      place,
    });

    setName("");
    setPlace("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <input
        placeholder="Destination"
        value={place}
        onChange={(e) =>
          setPlace(e.target.value)
        }
      />

      <button type="submit">
        Add Booking
      </button>
    </form>
  );
};

export default BookingForm;