import DestinationCard from "../components/DestinationCard";

const destinations = [
  {
    id: 1,
    name: "Paris",
    country: "France",
  },
  {
    id: 2,
    name: "Dubai",
    country: "UAE",
  },
  {
    id: 3,
    name: "Singapore",
    country: "Singapore",
  },
];

const Destinations = () => {
  return (
    <div className="page">
      <h2>Popular Destinations</h2>

      <div className="grid">
        {destinations.map((item) => (
          <DestinationCard
            key={item.id}
            destination={item}
          />
        ))}
      </div>
    </div>
  );
};

export default Destinations;