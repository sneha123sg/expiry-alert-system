import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./components/Home";
import Feat from "./components/Feat";
import About from "./components/About";
import Contact from "./components/Contact";
import Login from "./components/Login";
import Signup from "./components/Register";
import Footer from "./components/Footer";
import Dashboard from "./components/Dashboard";
import Settings from "./components/Settings";

import ProtectedRoute from "./components/ProtectedRoute";

import { useLocation } from "react-router-dom";

function App() {
  // const isLoggedIn = localStorage.getItem("token");

  const location = useLocation();
  const hideFooter =
    location.pathname === "/dashboard" || location.pathname === "/settings";

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Feat />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />
      </Routes>

      <br />
      <br />

      {/* <Footer/> */}
      {!hideFooter && <Footer />}

      {/* {!isLoggedIn && <Footer />} */}
    </>
  );
}

export default App;
