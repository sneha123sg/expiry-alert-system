import React from "react";
import { Link } from "react-router-dom";
import "../Home.css";

function Home() {
  const features = [
    {
      number: "01",
      title: "Add Your Items & Products",
      description:
        "Track medicines, groceries, cosmetics and other products by adding their expiry dates.",
    },
    {
      number: "02",
      title: "Track Expiry Status",
      description: "See whether items are Safe, Expiring Soon, or Expired.",
    },
    {
      number: "03",
      title: "Get Reminder Alerts",
      description: "Receive timely notifications before products expire.",
    },
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <h1>Never Miss an Expiry Date Again</h1>
        <p>
          Keep track of medicines, groceries, and cosmetics with smart expiry
          monitoring and timely reminders.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">
            <Link to="/Login">Get Started</Link>
          </button>

          <button className="secondary-btn">
            <Link to="/about">Learn More</Link>
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-container">
        <div>
          <p className="section-title">See How Expirel Works...</p>
          <p style={{ textAlign: "center" }}>
            From adding your first item to getting a Email reminder,
            <br></br>
            Expire Alert keeps your life organized automatically.
          </p>
          <br />
          {/* </p> */}
        </div>

        {features.map((feature, index) => (
          <div
            key={index}
            className={`feature-card ${index === 0 ? "active-card" : ""}`}
          >
            <div className="feature-number">{feature.number}</div>

            <div>
              <h4>{feature.title}</h4>
              <p>{feature.description}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Home;
