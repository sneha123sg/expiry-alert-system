import React from "react";
import "./FeaturesPage.css";

function Features() {
  return (
    <div className="features-page">
      
      <div className="hero-section">
        <h1>Features</h1>
        <p>
          Expiry Alert helps users efficiently manage medicines,
          groceries, cosmetics, and household products by
          providing intelligent expiry tracking and monitoring.
        </p>
      </div>

      <div className="feature-section">
        <div className="feature-number">01</div>

        <div className="feature-content">
          <h2>Comprehensive Product Management</h2>

          <p>
            Add and organize medicines, groceries, cosmetics,
            and other products in a centralized system.
            Maintain complete visibility of all stored items.
          </p>
        </div>
      </div>

      <div className="feature-section reverse">
        <div className="feature-number">02</div>

        <div className="feature-content">
          <h2>Real-Time Expiry Monitoring</h2>

          <p>
            Track the remaining validity period of products
            and identify items approaching expiration before
            they become unusable.
          </p>
        </div>
      </div>

      <div className="feature-section">
        <div className="feature-number">03</div>

        <div className="feature-content">
          <h2>Smart Search & Filtering</h2>

          <p>
            Instantly locate products using advanced search
            functionality and category-based filtering.
          </p>
        </div>
      </div>

      <div className="feature-section reverse">
        <div className="feature-number">04</div>

        <div className="feature-content">
          <h2>Insightful Dashboard Analytics</h2>

          <p>
            Gain a clear overview of safe, expiring, and expired
            products through an intuitive dashboard interface.
          </p>
        </div>
      </div>

    </div>
  );
}

export default Features;