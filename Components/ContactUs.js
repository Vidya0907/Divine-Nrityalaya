import React from "react";
import "../Styles/ContactUs.css";

const ContactUs = () => {
  return (
    <section className="schedule-section">
      <h2>Class Schedule</h2>
      <p className="affiliation">
        Affiliated to Akhil Bharatiya Gandharva Mahavidyalaya Mandal and Trinity College of Music London
      </p>

      <div className="schedule-grid">
        <div className="schedule-card">
          <h3>Wednesday & Friday</h3>
          <p className="location">St. Dominic Savio High School</p>
          <p className="time">4 PM to 8 PM</p>
        </div>

        <div className="schedule-card">
          <h3>Saturday & Sunday</h3>
          <p className="location">Holy Family High School</p>
          <p className="time">10 AM to 1 PM</p>
        </div>

        <div className="schedule-card">
          <h3>Tuesday & Saturday</h3>
          <p className="location">Mahakali Kanti Welfare</p>
          <p className="time">5 PM to 7 PM</p>
        </div>
      </div>

   
    </section>
  );
};

export default ContactUs;
