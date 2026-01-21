import { useState } from "react";
import Card from "./card";
import Button from "./button";

export default function Form() {
  return (
    <form id="form">
      <Card>
        <h2>Student registration form</h2>
        <PersonalInfo />
        <Experience />
        <div className="fee-card">
          <p>Course Fee</p>
          <p>₦9,999</p>
          <p>Seats are confirmed only after successful payment.</p>
        </div>
        <Agreement />
        <Button>Submit & Pay ₦9,999</Button>
      </Card>
    </form>
  );
}

function PersonalInfo() {
  return (
    <>
      <h3 className="series-1">Personal information</h3>
      <div className="layer-1">
        <Data>
          <label htmlFor="firtsname">
            First Name <span style={{ color: "#00f0ff" }}>*</span>
          </label>
          <input type="text" id="firtsname" />
        </Data>
        <Data>
          <label htmlFor="lastname">
            Last Name <span style={{ color: "#00f0ff" }}>*</span>
          </label>
          <input type="text" id="lastname" />
        </Data>
      </div>
      <Data>
        <label htmlFor="email">
          Email Address <span style={{ color: "#00f0ff" }}>*</span>
        </label>
        <input type="email" id="email" />
        <span>Used to send course links and materials</span>
      </Data>
      <Data>
        <label htmlFor="whatsappNum">
          WhatsApp Number <span style={{ color: "#00f0ff" }}>*</span>
        </label>
        <input type="number" id="whatsappNum" />
        <span>Used for updates and tutor communication</span>
      </Data>
      <Data>
        <label htmlFor="country">Country</label>
        <select name="country" id="country">
          <option value="select-country" disabled>
            Select country
          </option>
          <option value="Nigeria">Nigeria</option>
          <option value="Ghana">Ghana</option>
          <option value="Kenya">Kenya</option>
          <option value="South-Africa">South Africa</option>
          <option value="others">Others</option>
        </select>
      </Data>
    </>
  );
}

function Experience() {
  return (
    <>
      <h3 className="series-1">Experience</h3>
      <Data>
        <label>
          Do you have prior computer knowledge?
          <span style={{ color: "#00f0ff" }}> *</span>
        </label>
        <div>
          <label htmlFor="experienceYes" className="xp-styling">
            <input type="radio" name="xp" id="experienceYes" />
            <p>Yes</p>
          </label>
          <label htmlFor="experienceNo" className="xp-styling">
            <input type="radio" name="xp" id="experienceNo" />
            <p>No</p>
          </label>
        </div>
      </Data>
      <div className="note-card">
        Note: This course is designed for learners with basic computer skills.
      </div>
      <Data>
        <label htmlFor="current-xp">Current Skills / Experience</label>
        <textarea
          name="current-skills"
          id="current-xp"
          className="current-skills"
          placeholder="Breifly describe your current skill with computers/design"
        ></textarea>
      </Data>
    </>
  );
}

function Agreement() {
  return (
    <>
      <h3 className="series-1">Agreement</h3>
      <Data>
        <label htmlFor="agreeCommunication">
          <input type="checkbox" id="agreeCommunication" />
          <span>
            I agree to receive course communication via Email and WhatsApp
          </span>
        </label>
      </Data>
    </>
  );
}

function Data({ children }) {
  const [input, setInput] = useState("");

  return <div className="data">{children}</div>;
}
