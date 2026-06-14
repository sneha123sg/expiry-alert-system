// import React, { useState } from "react";
// import axios from "axios";
// import "./Login.css";

// function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = async () => {
//     try {
//       const response = await axios.post(
//         "http://localhost:5000/api/users/login",
//         {
//           email,
//           password,
//         }
//       );

//       if (response.data.message === "Login Success") {
//         localStorage.setItem(
//   "userName",
//   response.data.name
// );

// localStorage.setItem(
//   "userEmail",
//   response.data.email
// );

// localStorage.setItem(
//   "isLoggedIn",
//   "true"
// );
//         alert("Going to dashboard");
//         window.location.href = "/dashboard";
//       } else {
//         alert("Invalid Credentials");
//       }
//     } catch (error) {
//       console.log(error);
//       alert("Login Failed");
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-card">
//         <h2>Welcome Back</h2>
//         <p className="subtitle">Sign in to continue</p>

//         <input
//           type="email"
//           placeholder="Enter Email"
//           className="input-field"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />

//         <input
//           type="password"
//           placeholder="Enter Password"
//           className="input-field"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />

//         <button
//           className="login-btn"
//           onClick={handleLogin}
//         >
//           Login
//         </button>
//       </div>
//     </div>
//   );
// }

// export default Login;

import React, { useState } from "react";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/users/login",
        {
          email,
          password,
        }
      );

      if (response.data.message === "Login Success") {
        localStorage.setItem("userName", response.data.name);
        localStorage.setItem("userEmail", response.data.email);
        localStorage.setItem("isLoggedIn", "true");

        alert("Going to dashboard");
        window.location.href = "/dashboard";
      } else {
        alert("Invalid Credentials");
      }
    } catch (error) {
      console.log(error);
      alert("Login Failed");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Welcome Back</h2>
        <p className="subtitle">Sign in to continue</p>

        <input
          type="email"
          placeholder="Enter Email"
          className="input-field"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="password-container">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter Password"
            className="input-field password-field"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="button"
            className="eye-btn"
            onClick={() =>
              setShowPassword(!showPassword)
            }
          >
            {showPassword ? (
              <FaEyeSlash />
            ) : (
              <FaEye />
            )}
          </button>
        </div>

        <button
          className="login-btn"
          onClick={handleLogin}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;