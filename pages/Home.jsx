import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

function Home() {
  const { user } = useContext(AuthContext);

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>✈️ Explore The World With Us</h1>

          <p>
            Welcome {user}! Discover amazing destinations,
            exclusive travel packages, and unforgettable adventures.
          </p>

          <div className="hero-buttons">
            <Link to="/destinations">
              <button>Explore Destinations</button>
            </Link>

            <Link to="/bookings">
              <button className="secondary-btn">
                Book Your Trip
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <h2>Why Choose Us?</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>🌎 Worldwide Tours</h3>
            <p>
              Explore over 100+ destinations across the globe.
            </p>
          </div>

          <div className="feature-card">
            <h3>🏨 Best Hotels</h3>
            <p>
              Premium hotels with affordable pricing.
            </p>
          </div>

          <div className="feature-card">
            <h3>✈️ Easy Booking</h3>
            <p>
              Book flights, hotels and packages instantly.
            </p>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="popular">
        <h2>Popular Destinations</h2>

        <div className="destination-grid">
          <div className="destination-card">
            <img
              src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34"
              alt="Paris"
            />
            <h3>Paris</h3>
          </div>

          <div className="destination-card">
            <img
              src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c"
              alt="Dubai"
            />
            <h3>Dubai</h3>
          </div>

          <div className="destination-card">
            <img
              src="https://images.unsplash.com/photo-1525625293386-3f8f99389edd"
              alt="Singapore"
            />
            <h3>Singapore</h3>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="stats">
        <div className="stat-box">
          <h2>50K+</h2>
          <p>Happy Travelers</p>
        </div>

        <div className="stat-box">
          <h2>120+</h2>
          <p>Destinations</p>
        </div>

        <div className="stat-box">
          <h2>15+</h2>
          <p>Years Experience</p>
        </div>

        <div className="stat-box">
          <h2>24/7</h2>
          <p>Support</p>
        </div>
      </section>
    </>
  );
}

export default Home;