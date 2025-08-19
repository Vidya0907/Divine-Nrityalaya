import React, { useState } from "react";

import "../Styles/Reviews.css";


const Reviews = () => {
 
  const reviews = [
    {
      name: "Aditi",
      role: "Parent of Student",
      quote:
        "Divine Nrityalaya has nurtured my daughter's passion for dance. The discipline and values taught here are truly exceptional.",
    },
    {
      name: "Rianna",
      role: "Student",
      quote:
        "The way classical dance is taught here feels divine. It’s not just about steps — it’s about soul and storytelling.",
    },
    {
      name: "Lilly",
      role: "Bharatanatyam Enthusiast",
      quote:
        "Every performance is filled with devotion and expression. A perfect blend of tradition and excellence!",
    },
    {
      name: "Sareena",
      role: "Parent",
      quote:
        "We love how Divine Nrityalaya celebrates Indian culture through dance. It’s a blessing for children to learn.",
    },
    {
      name: "Renita",
      role: "Student",
      quote:
        "Every session feels sacred and special. The gurus are experienced, patient, and inspiring!",
    },
  ];

  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 3;

  const handlePrev = () => {
    setStartIndex((prev) =>
      prev === 0 ? reviews.length - visibleCount : prev - 1
    );
  };

  const handleNext = () => {
    setStartIndex((prev) =>
      prev + visibleCount >= reviews.length ? 0 : prev + 1
    );
  };

  const visibleReviews = reviews.slice(
    startIndex,
    startIndex + visibleCount
  );

  return (
    <section className="testimonial-section">
      <div className="testimonial-header">
        <h2>What Our Community Says</h2>
        <p>Hear from our students and well-wishers</p>
      </div>

      <div className="testimonial-slider">
        <div className="testimonial-nav">
          <button onClick={handlePrev} className="nav-btn">&lt;</button>
        </div>

        <div className="testimonial-cards">
          {visibleReviews.map((review, index) => (
            <div className="testimonial-card" key={index}>
              <p className="quote">“{review.quote}”</p>
              <div className="reviewer">
                <p>{review.name}</p>
                {/* <span>{review.role}</span> */}
              </div>
            </div>
          ))}
        </div>

        <div className="testimonial-nav">
          <button onClick={handleNext} className="nav-btn">&gt;</button>
        </div>
      </div>
    </section>
  );
};



export default Reviews;
