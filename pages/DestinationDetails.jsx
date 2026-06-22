import { useParams } from "react-router-dom";

function DestinationDetails() {
  const { id } = useParams();

  const destinations = {
    1: {
      name: "Paris",
      country: "France",
      price: "$1200",
      rating: "4.8 ⭐",
      image:
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
      description:
        "Paris is known as the City of Light and is famous for the Eiffel Tower, world-class museums, fashion, and romantic atmosphere.",
      activities: [
        "Visit Eiffel Tower",
        "Seine River Cruise",
        "Louvre Museum Tour",
        "Shopping"
      ]
    },
    2: {
      name: "Dubai",
      country: "UAE",
      price: "$1500",
      rating: "4.9 ⭐",
      image:
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
      description:
        "Dubai is a modern city famous for luxury shopping, skyscrapers, desert safaris, and beautiful beaches.",
      activities: [
        "Burj Khalifa Visit",
        "Desert Safari",
        "Dubai Mall",
        "Marina Cruise"
      ]
    },
    3: {
      name: "Singapore",
      country: "Singapore",
      price: "$1300",
      rating: "4.7 ⭐",
      image:
        "https://images.unsplash.com/photo-1525625293386-3f8f99389edd",
      description:
        "Singapore is a vibrant city-state known for cleanliness, Gardens by the Bay, and excellent food culture.",
      activities: [
        "Universal Studios",
        "Marina Bay Sands",
        "Gardens by the Bay",
        "Sentosa Island"
      ]
    }
  };

  const destination = destinations[id];

  if (!destination) {
    return <h2>Destination Not Found</h2>;
  }

  return (
    <div className="page">
      <h1>{destination.name}</h1>

      <img
        src={destination.image}
        alt={destination.name}
        style={{
          width: "100%",
          maxWidth: "700px",
          borderRadius: "10px",
          marginBottom: "20px"
        }}
      />

      <h3>Country: {destination.country}</h3>
      <h3>Package Price: {destination.price}</h3>
      <h3>Rating: {destination.rating}</h3>

      <p>{destination.description}</p>

      <h3>Popular Activities</h3>

      <ul>
        {destination.activities.map((activity, index) => (
          <li key={index}>{activity}</li>
        ))}
      </ul>

      <button
        style={{
          marginTop: "20px",
          padding: "10px 20px"
        }}
      >
        Book Now
      </button>
    </div>
  );
}

export default DestinationDetails;