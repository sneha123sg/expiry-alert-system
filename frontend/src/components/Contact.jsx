import React from "react";

function Contact() {
  return (
    <div className="contact-container">
      <div className="contact-card">
        <h1 className="contact-title">Contact Us</h1>

        <p className="contact-subtitle">
          We value your feedback and inquiries. Please feel free to contact us
          using the form below or through our contact information.
        </p>

        <div className="contact-content">
          <div className="contact-info">
            <h3>Contact Information</h3>

            <div className="info-item">
              <h4>Email</h4>
              <p>support@expiryalert.com</p>
            </div>

            <div className="info-item">
              <h4>Phone</h4>
              <p>+91 98765 43210</p>
            </div>

            <div className="info-item">
              <h4>Address</h4>
              <p>Bangalore, Karnataka, India</p>
            </div>

            {/* <div className="info-item">
              <h4>Working Hours</h4>
              <p>Monday - Saturday</p>
              <p>9:00 AM - 6:00 PM</p>
            </div> */}
          </div>

          <form className="contact-form">
            <div className="input-group">
              <label>Full Name</label>
              <input type="text" placeholder="Enter your full name" />
            </div>

            <div className="input-group">
              <label>Email Address</label>
              <input type="email" placeholder="Enter your email address" />
            </div>

            <div className="input-group">
              <label>Subject</label>
              <input type="text" placeholder="Enter subject" />
            </div>

            <div className="input-group">
              <label>Message</label>
              <textarea
                rows="4"
                placeholder="Write your message here"
              ></textarea>
            </div>

            <button type="submit" className="send-btn">
              Send Message
            </button>
          </form>
        </div>
      </div>

      <style>{`
        body{
            background: linear-gradient(135deg, #e0f2fe, #dbeafe);
        }
        .contact-container {
          min-height: 100vh;
          // background: #f5f7fa;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 60px 20px;
        }

        .contact-card {
          width: 100%;
          max-width: 1100px;
          background: #ffffff;
          border-radius: 18px;
          padding: 50px;
          box-shadow: 0 12px 35px rgba(0, 0, 0, 0.08);
          animation: fadeIn 0.8s ease-in-out;
        }

        .contact-title {
          text-align: center;
          font-size: 2.8rem;
          font-weight: 700;
          color: #001f3f;
          margin-bottom: 10px;
        }

        .contact-subtitle {
          text-align: center;
          color: #64748b;
          font-size: 1rem;
          line-height: 1.6;
          margin-bottom: 45px;
        }

        .contact-content {
          display: grid;
          grid-template-columns: 340px 1fr;
          gap: 40px;
        }

        .contact-info {
          background: linear-gradient(
    135deg,
    #001f3f,
    #06437c
  );
          color: white;
          padding: 35px;
          border-radius: 14px;
        }

        .contact-info h3 {
          margin-bottom: 25px;
          font-size: 1.5rem;
          border-bottom: 1px solid rgba(255,255,255,0.3);
          padding-bottom: 12px;
        }

        .info-item {
          margin-bottom: 25px;
        }

        .info-item h4 {
          font-size: 1rem;
          margin-bottom: 6px;
          font-weight: 600;
        }

        .info-item p {
          margin: 0;
          color: #dbeafe;
          line-height: 1.6;
        }

        .contact-form {
          background: #f8fafc;
          padding: 30px;
          border-radius: 14px;
        }

        .input-group {
          margin-bottom: 22px;
        }

        .input-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 600;
          color: #334155;
        }

        .input-group input,
        .input-group textarea {
          width: 100%;
          padding: 14px;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          font-size: 1rem;
          box-sizing: border-box;
          transition: all 0.3s ease;
        }

        .input-group input:focus,
        .input-group textarea:focus {
          outline: none;
          border-color: #2563eb;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
        }

        .send-btn {
          width: 100%;
          background: linear-gradient(
    135deg,
    #001f3f,
    #06437c
  );
          color: white;
          border: none;
          padding: 14px;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.3s ease;
        }

        .send-btn:hover {
          background: #1d4ed8;
        }

        @media (max-width: 768px) {
          .contact-content {
            grid-template-columns: 1fr;
          }

          .contact-card {
            padding: 30px;
          }

          .contact-title {
            font-size: 2rem;
          }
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
        }

      `}</style>
    </div>
  );
}

export default Contact;
