// import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
// import Login from "./Login";
// import Register from "./Register";
// import Dashboard from "./Dashboard";
// import Navbar from "./components/Navbar";

// function Home() {
//   return (
//     <div
//       style={{
//         textAlign: "center",
//         marginTop: "100px",
//       }}
//     >
//       <h1>Expiry Alert</h1>
//       <p>Track expiry dates of medicines, groceries and cosmetics</p>

//       <Link to="/login">
//         <button style={{ margin: "10px", padding: "10px 20px" }}>
//           Login
//         </button>
//       </Link>

//       <Link to="/register">
//         <button style={{ margin: "10px", padding: "10px 20px" }}>
//           Register
//         </button>
//       </Link>
//     </div>
//   );
// }

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/dashboard" element={<Dashboard />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;


import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./components/Home";
import Feat from "./components/Feat";
import About from "./components/About";
import Contact from "./components/Contact";
import Login from "./components/Login";
import Signup from "./components/Register";
import Footer from "./components/Footer";
import Dashboard from "./components/Dashboard";
function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Feat />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          
        </Routes>
        <Footer/>
      </BrowserRouter>
    </>
  );
}

export default App;