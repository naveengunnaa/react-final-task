import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import useFetch from "../hooks/useFetch";

function Profile() {
  const { user } = useContext(AuthContext);

  const travelers = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  return (
    <div className="profile-page">

      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-avatar">
          {user.charAt(0)}
        </div>

        <div>
          <h1>{user}</h1>
          <p>Premium Traveler Member</p>
          <p>Member Since 2024</p>
        </div>
      </div>

      {/* Travel Statistics */}
      <div className="profile-stats">

        <div className="profile-stat-card">
          <h2>18</h2>
          <p>Trips Completed</p>
        </div>

        <div className="profile-stat-card">
          <h2>7</h2>
          <p>Countries Visited</p>
        </div>

        <div className="profile-stat-card">
          <h2>4</h2>
          <p>Upcoming Trips</p>
        </div>

        <div className="profile-stat-card">
          <h2>Gold</h2>
          <p>Loyalty Status</p>
        </div>

      </div>

      {/* Upcoming Trips */}
      <div className="profile-section">
        <h2>Upcoming Trips</h2>

        <div className="trip-grid">

          <div className="trip-card">
            <h3>Paris, France</h3>
            <p>Departure: 12 Aug 2026</p>
            <p>Duration: 7 Days</p>
          </div>

          <div className="trip-card">
            <h3>Dubai, UAE</h3>
            <p>Departure: 05 Oct 2026</p>
            <p>Duration: 5 Days</p>
          </div>

        </div>
      </div>

      {/* Recent Bookings */}
      <div className="profile-section">
        <h2>Recent Bookings</h2>

        <table className="booking-table">
          <thead>
            <tr>
              <th>Destination</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Singapore</td>
              <td>15 Jun 2026</td>
              <td>Completed</td>
            </tr>

            <tr>
              <td>Maldives</td>
              <td>10 Apr 2026</td>
              <td>Completed</td>
            </tr>

            <tr>
              <td>Thailand</td>
              <td>25 Jan 2026</td>
              <td>Completed</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* API Integration */}
      <div className="profile-section">
        <h2>Travel Community Members</h2>

        <div className="member-grid">
          {travelers.slice(0, 6).map((member) => (
            <div
              key={member.id}
              className="member-card"
            >
              <h4>{member.name}</h4>
              <p>{member.email}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default Profile;