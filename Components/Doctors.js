import React from 'react';
import '../Styles/Doctors.css';
import img1 from '../Assets/gl1.png'; 
import img2 from '../Assets/gl2.png'; 
import img3 from '../Assets/gl3.png'; 
import img4 from '../Assets/gl4.png'; 
import img5 from '../Assets/gl5.png'; 
import img6 from '../Assets/gl6.png'; 
import img7 from '../Assets/gl7.png'; 
import img8 from '../Assets/gl8.png';


const images = [
  { src: img1, title: 'Grace in Motion' },
  { src: img2, title: 'Expressions of Rhythm' },
  { src: img3, title: 'Moments on Stage' },
  { src: img4, title: 'Divine Harmony' },
  { src: img5, title: 'Traditional Beauty' },
  { src: img6, title: 'Passion & Precision' },
   { src: img7, title: 'Passion & Precision' },
    { src: img8, title: 'Passion & Precision' },
];

const Doctors = () => {
  return (
    <section className="creative-gallery" id="gallery">
      <h2 className="gallery-title">Our Dance Gallery</h2>
      <p className="gallery-subtitle">A glimpse into the world of Divine Nrityalaya</p>
      <div className="gallery-grid">
        {images.map((image, index) => (
          <div className="gallery-item" key={index}>
            <img src={image.src} alt={image.title} className="gallery-img" />
            <div className="overlay">
              {/* <h3>{image.title}</h3> */}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};


export default Doctors;
