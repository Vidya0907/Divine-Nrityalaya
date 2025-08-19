import React from 'react';
import "../Styles/BookAppointment.css";
import aboutImage from '../Assets/v2.jpg'; // Replace with your image path

const BookAppointment = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="about-top">
          <div className="about-left">
            <p className="about-label">About Us</p>
            <h1 className="about-title">
              Experience the Grace of Bharatanatyam <br /> with Divine Nrityalaya
            </h1>
            <button className="about-btn">Get Started</button>
          </div>
          <div className="about-right">
            <p className="about-description">
              Discover the beauty and discipline of classical dance. At Divine Nrityalaya, we cultivate not just performers,
              but artists dedicated to tradition, rhythm, and self-expression. Join us on a journey of culture, creativity, and excellence.
            </p>
          </div>
        </div>

        <div className="about-content-grid">
          <div className="about-image-card">
            <img src={aboutImage} alt="Divine Nrityalaya class" />
            <div className="overlay-text">
              <h3>Our Story</h3>
              <p>
                Founded with a passion for Bharatanatyam, Divine Nrityalaya has nurtured aspiring dancers through
                dedicated training and cultural immersion.
              </p>
            </div>
          </div>

          <div className="mission-card light-green">
            <h3 className='mh'>Our Mission</h3>
            <p>
              To impart classical dance education that empowers individuals with discipline, confidence, and
              a deep-rooted cultural foundation.
            </p>
          </div>

          <div className="vision-card deep-green">
            <h3 className='vh'>Our Vision</h3>
            <p>
              To be a global center of excellence in classical dance, fostering artistic growth and preserving India’s rich heritage.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default BookAppointment;
