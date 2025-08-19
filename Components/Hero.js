import React from "react";
import "../Styles/Hero.css";
import heroImage from "../Assets/heropic.png"; // Replace with your image path

function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h3>Grace in Every Step</h3>
        {/* <br/> */}
<h1>Step into the World of Divine Nrityalaya</h1>
<p>Immerse yourself in the timeless beauty of classical dance. Learn from passionate experts and let every step bring you closer to mastery. Begin your graceful journey with us today.</p>
<button className="hero-btn">Enroll Now</button>

      </div>
      <div className="hero-image">
        <img src={heroImage} alt="Dance" />
      </div>
    </section>
  );
}

export default HeroSection;
