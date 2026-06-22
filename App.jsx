import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import DestinationDetails from "./pages/DestinationDetails";
import Bookings from "./pages/Bookings";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Profile from "./pages/Profile";

import Services from "./pages/services/Services";
import Flights from "./pages/services/Flights";
import Hotels from "./pages/services/Hotels";
import Packages from "./pages/services/Packages";

import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/destinations"
            element={<Destinations />}
          />

          <Route
            path="/destination/:id"
            element={
              <DestinationDetails />
            }
          />

          <Route
            path="/bookings"
            element={<Bookings />}
          />

          <Route
            path="/services"
            element={<Services />}
          >
            <Route
              path="flights"
              element={<Flights />}
            />

            <Route
              path="hotels"
              element={<Hotels />}
            />

            <Route
              path="packages"
              element={<Packages />}
            />
          </Route>

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="/contact"
            element={<Contact />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;