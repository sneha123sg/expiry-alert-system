import React from "react";
// import "./About.css";

function About() {
  return (
    <div className="about-container">
      <div className="about-card">
        <h1 className="about-title">About Expiry Alert</h1>

        <div className="about-intro-div">
          <p className="about-intro">
            Expiry Alert is a smart product management platform designed to help
            users track expiry dates and avoid unnecessary waste.
          </p>
        </div>

        <div className="about-content">
          <div className="feature-box">
            <h3>📅 Expiry Tracking</h3>
            <p>
              Keep track of medicines, groceries, cosmetics, and other products
              in one place.
            </p>
          </div>

          <div className="feature-box">
            <h3>🔔 Smart Reminders</h3>
            <p>
              Receive timely notifications before products reach their expiry
              date.
            </p>
          </div>

          <div className="feature-box">
            <h3>💊 Health & Safety</h3>
            <p>
              Avoid health risks caused by using expired medicines and personal
              care products.
            </p>
          </div>

          <div className="feature-box">
            <h3>♻️ Reduce Waste</h3>
            <p>
              Minimize unnecessary disposal of products by managing them
              efficiently.
            </p>
          </div>

          <div className="feature-box">
            <h3>📱 User Friendly</h3>
            <p>
              Simple and intuitive interface designed for users of all ages.
            </p>
          </div>

          <div className="feature-box">
            <h3>🚀 Future Ready</h3>
            <p>
              Planned features include email alerts, barcode scanning, and cloud
              synchronization.
            </p>
          </div>
        </div>

        <div className="mission-section">
          <h2>Our Mission</h2>
          <p>
            Our mission is to help individuals and families stay organized, save
            money, reduce waste, and maintain a healthier lifestyle through
            effective expiry date management.
          </p>
        </div>
      </div>

      <style>{`
        .about-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #eef2ff, #dbeafe);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 50px 20px;
}

.about-card {
  max-width: 1100px;
  width: 100%;
  background: #fff;
  padding: 40px;
  border-radius: 20px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.12);
  animation: fadeIn 0.8s ease-in-out;
}

.about-title {
  text-align: center;
  font-size: 2.5rem;
  // color: #2563eb;
  color: #001f3f;
  margin-bottom: 20px;
  font-weight: 700;
}

.about-intro {
  text-align: center;
  font-size: 1.2rem;
  color: #555;
  margin-bottom: 40px;
  line-height: 1.8;
}
.about-intro-div{
  width:700px;
  display:flex;
  justify-content:center;
  align-items:center;
  text-align:center;
  flex-direction:column;
  margin:auto;
}
.about-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 25px;
}

.feature-box {
  background: #f8fafc;
  padding: 25px;
  border-radius: 15px;
  border-left: 5px solid #2563eb;
  transition: all 0.3s ease;
}

.feature-box:hover {
  transform: translateY(-8px);
  box-shadow: 0 10px 25px rgba(37, 99, 235, 0.2);
}

.feature-box h3 {
  color: #001f3f;
  margin-bottom: 12px;
  font-size: 20px;
}

.feature-box p {
  color: #555;
  line-height: 1.6;
}

.mission-section {
  margin-top: 50px;
  text-align: center;
  // background: linear-gradient(135deg, #2563eb, #1e40af);
  background: linear-gradient(
    135deg,
    #001f3f,
    #06437c
  );
  color: white;
  padding: 30px;
  border-radius: 15px;
}

.mission-section h2 {
  margin-bottom: 15px;
  font-size: 1.5rem;
}

.mission-section p {
  font-size: 1.1rem;
  line-height: 1.8;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}    
      `}</style>
    </div>
  );
}

export default About;
