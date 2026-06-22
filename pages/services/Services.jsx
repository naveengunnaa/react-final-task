import { Link, Outlet } from "react-router-dom";

function Services() {
  return (
    <div className="services-page">
      <div className="services-header">
        <h1>Our Travel Services</h1>
        <p>
          We provide complete travel solutions including flight
          bookings, hotel reservations, and customized holiday
          packages to make your journey seamless and memorable.
        </p>
      </div>

      <div className="service-overview">
        <div className="service-box">
          <h3>✈️ Flight Booking</h3>
          <p>
            Domestic and international flight bookings at the
            best available prices.
          </p>
        </div>

        <div className="service-box">
          <h3>🏨 Hotel Reservations</h3>
          <p>
            Luxury, business, and budget-friendly accommodations
            worldwide.
          </p>
        </div>

        <div className="service-box">
          <h3>🌴 Holiday Packages</h3>
          <p>
            Customized tour packages designed for families,
            couples, and adventure travelers.
          </p>
        </div>
      </div>

      <div className="service-navigation">
        <Link to="flights" className="service-link">
          Flights
        </Link>

        <Link to="hotels" className="service-link">
          Hotels
        </Link>

        <Link to="packages" className="service-link">
          Packages
        </Link>
      </div>

      <div className="nested-content">
        <Outlet />
      </div>

      <div className="why-choose-us">
        <h2>Why Choose Our Services?</h2>

        <div className="benefits-grid">
          <div className="benefit-card">
            <h3>24/7 Support</h3>
            <p>
              Dedicated travel experts available around the clock.
            </p>
          </div>

          <div className="benefit-card">
            <h3>Best Price Guarantee</h3>
            <p>
              Competitive pricing with exclusive travel deals.
            </p>
          </div>

          <div className="benefit-card">
            <h3>Trusted by Travelers</h3>
            <p>
              Thousands of satisfied customers worldwide.
            </p>
          </div>

          <div className="benefit-card">
            <h3>Easy Booking</h3>
            <p>
              Fast and secure booking process in just a few steps.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Services;