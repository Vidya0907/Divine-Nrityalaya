import React from "react";
import "../Styles/Info.css";
import image1 from "../Assets/c1.png"; // Replace with actual image path
import image2 from "../Assets/c2.png"; // Replace with actual image path
import image3 from "../Assets/c3.png"; // Replace with actual image path

const Info = () => {
  return (
    <section class="why-us">
  <div class="why-us-container">
    <div class="why-us-image">
      <img src={image1} alt="Classical Dance at Divine Nrityalaya" />
    </div>
    <div class="why-us-text">
      <h2>Why Choose Divine Nrityalaya?</h2>
      <p>
        At Divine Nrityalaya, we believe dance is more than just movement — it's a sacred expression of tradition, discipline, and devotion.
        Our institute blends classical rigor with a nurturing environment to help every student grow in grace, confidence, and rhythm.
      </p>
      <ul>
        <li>Experienced and dedicated Gurus</li>
        <li>Focus on Bharatanatyam and other classical forms</li>
        <li>Personalized attention and structured curriculum</li>
        <li>Regular stage performances and arangetrams</li>
        <li>A legacy of excellence and cultural enrichment</li>
      </ul>
    </div>
  </div>
</section>

  );
};

export default Info;
