import React from 'react';
import "../Styles/Services.css";
import img1 from '../Assets/c1.png'; 
import img2 from '../Assets/c2.png'; 
import img3 from '../Assets/c3.png'; 
import img4 from '../Assets/c4.png'; 

const classes = [
  {
    title: 'Bharatanatyam',
    description: 'Experience the beauty and discipline of this ancient classical dance form.',
    image: img1,
  },
  {
    title: 'Kathak',
    description: 'Dive into the grace and storytelling tradition of Kathak.',
    image: img2,
  },
  {
    title: 'Piano',
    description: 'Learn classical and contemporary piano in a guided environment.',
    image: img4,
  },
  {
    title: 'Keyboard',
    description: 'Master melodies and chords with our fun, structured keyboard sessions.',
    image: img3,
  },
];

const ClassesOffered = () => {
  return (
    <section className="classes-section">
      <div className="container">
        <h2 className="section-title">Classes Offered</h2>
        <div className="classes-grid">
          {classes.map((cls, index) => (
            <div className="class-card" key={index}>
              <img src={cls.image} alt={cls.title} className="class-image" />
              <h3 className="class-title">{cls.title}</h3>
              <p className="class-description">{cls.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClassesOffered;
