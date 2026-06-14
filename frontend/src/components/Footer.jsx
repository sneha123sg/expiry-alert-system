import React from "react";
// import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section brand">
          <h2>Expiry Alert</h2>
          <p>
            Track medicines, groceries, and cosmetics. Get smart reminders
            before products expire and stay organized effortlessly.
          </p>
        </div>

        <div className="footer-section">
          <h3>Features</h3>
          <ul>
            <li>Add Products</li>
            <li>Expiry Tracking</li>
            <li>Search & Filter</li>
            <li>Reminder Alerts</li>
            <li>Dashboard Analytics</li>
          </ul>
        </div>
       
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Features</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Support</h3>
          <ul>
            <li>Help Center</li>
            <li>FAQs</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>
      </div>

      <hr />

      <div className="footer-bottom">
        © 2026 Expiry Alert. All Rights Reserved.
      </div>

      <style>{`
        .footer {
        background: linear-gradient(
            135deg,
            #001f3f,
            #0b2447
        );

        color: white;
            padding: 60px 80px 20px;
            margin-top: 80px;
        }

        .footer-container {
        display: grid;
        grid-template-columns: 2fr 1fr 1fr 1fr;
        gap: 50px;
        }

        .brand h2 {
        font-size: 32px;
        margin-bottom: 15px;
        }

        .brand p {
        color: #cbd5e1;
        line-height: 1.8;
        }

        .footer-section h3 {
        margin-bottom: 20px;
        color: white;
        }

        .footer-section ul {
        list-style: none;
        padding: 0;
        }

        .footer-section li {
        margin-bottom: 12px;
        color: #cbd5e1;
        cursor: pointer;
        transition: 0.3s;
        font-size: 15px;
        }

        .footer-section li:hover {
        color: #60a5fa;
        }

        .footer hr {
        border: none;
        border-top: 1px solid rgba(255,255,255,0.15);
        margin: 40px 0 20px;
        }

        .footer-bottom {
        text-align: center;
        color: #94a3b8;
        font-size: 14px;
        }

        /* Responsive */

        @media (max-width: 768px) {
        .footer {
            padding: 40px 25px;
        }

        .footer-container {
            grid-template-columns: 1fr;
            gap: 30px;
        }

        .brand h2 {
            font-size: 28px;
        }
        }
    `}</style>
    </footer>
  );
}

export default Footer;
