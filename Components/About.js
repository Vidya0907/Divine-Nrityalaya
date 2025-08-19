import React from "react";
import "../Styles/About.css";

const About = () => {
  return (
    <div className="form-container1">
      <h1 className="title">Registration Form</h1>
     

      <hr />

      <form>
        <label>Full Name (Block Capitals):</label>
        <input type="text" />

        <label>Date of Birth:</label>
        <input type="date" />

        <label>Name of Parent / Guardian:</label>
        <input type="text" />

        <label>Residential Address:</label>
        <textarea rows="2"></textarea>

        <label>Mobile No:</label>
        <input type="text" />

        <label>Profession, School or College:</label>
        <input type="text" />

        <label>Courses Offered (Tick off the desired subjects):</label>
        <div className="checkbox-group1">
          <label><input type="checkbox" /> Bharatanatyam</label>
          <label><input type="checkbox" /> Kathak</label>
          <label><input type="checkbox" /> Yoga</label>
          <label><input type="checkbox" /> Hindustani Vocal</label>
          <label><input type="checkbox" /> Piano</label>
        </div>

        <label>Previous training, if any:</label>
        <input type="text" />

        <div className="signature-section1">
          <div>
            <label>Date:</label>
            <input type="date" />
          </div>
          <div>
            <label>Applicant's Signature:</label>
            <input type="text" />
          </div>
          <div>
            <label>Parent / Guardian:</label>
            <input type="text" />
          </div>
        </div>

        {/* <p className="director-sign1">Director</p> */}
      </form>

      <hr />

      <div className="declaration1">
      
        <ol>
          <li>Students shouldn't be absent for class unless there is a genuine reason.</li>
          <li>No entry into class without a proper uniform.</li>
          <li>Fees should be paid on the 1st class of every month; if not, a ₹100 fine applies.</li>
          <li>No dance can be practiced or performed without permission of Divine Nrityalaya.</li>
          <li>If a student is absent for a month or two and doesn't resume, their admission will be canceled. Readmission requires ₹200 fee.</li>
          <li>If featured in YouTube videos, student consents to usage; videos will not be removed.</li>
          <li>Separate charges apply for YouTube/video editing and choreography.</li>
          <li>Parents must bear costume charges for any program.</li>
          <li>All students must participate in the yearly Annual Day program; charges apply.</li>
        </ol>
        <p><b>NEED TO MAKE THIS CHECKBOX </b>I have read the rules and regulations of Divine Nrityalaya and will abide by it.</p>

        <hr/>
      </div>
    </div>
  );
};

export default About;
