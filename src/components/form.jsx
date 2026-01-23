import Card from "./card";
import Button from "./button";
import {
  DataEmail,
  DataTextArea,
  DataCheckBox,
  DataNum,
  DataSelect,
  DataText,
  DataRadio,
} from "./Data";
import { useState } from "react";

export default function Form() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    whatsAppNum: "",
    country: "select-country",
    experienced: "",
    currentXp: "",
    agreeCommunication: false,
  });

  const submitData = async (e) => {
    e.preventDefault();
    if (
      formData.firstName === "" ||
      formData.lastName === "" ||
      formData.email === "" ||
      formData.whatsAppNum === "" ||
      formData.experienced === "" ||
      formData.currentXp === "" ||
      !formData.agreeCommunication
    ) {
      alert("Empty input field");
      throw new Error("Empty field");
    }

    try {
      const response = await fetch("https://goooo.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Bad network response, try again");
      }

      const result = await response.json();
      console.log("Successful", result);
      alert("Application submitted successfuly");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        whatsAppNum: "",
        country: "select-country",
        experienced: "",
        currentXp: "",
        agreeCommunication: false,
      });
    } catch (error) {
      console.error("Error during form submission:", error);
      alert("submisson Failed");
    }
  };

  return (
    <form onSubmit={(e) => submitData(e)} id="form">
      <Card>
        <h2>Student registration form</h2>
        <PersonalInfo formData={formData} setFormData={setFormData} />
        <Experience formData={formData} setFormData={setFormData} />
        <div className="fee-card">
          <p>Course Fee</p>
          <p>₦9,999</p>
          <p>Seats are confirmed only after successful payment.</p>
        </div>
        <Agreement formData={formData} setFormData={setFormData} />
        <Button>Submit & Pay ₦9,999</Button>
      </Card>
    </form>
  );
}

function PersonalInfo({ formData, setFormData }) {
  return (
    <>
      <h3 className="series-1">Personal information</h3>
      <div className="layer-1">
        <DataText formData={formData} setFormData={setFormData}>
          <label htmlFor="firstName">
            First Name <span style={{ color: "#00f0ff" }}>*</span>
          </label>
        </DataText>
        <DataText formData={formData} setFormData={setFormData}>
          <label htmlFor="lastName">
            Last Name <span style={{ color: "#00f0ff" }}>*</span>
          </label>
        </DataText>
      </div>
      <DataEmail formData={formData} setFormData={setFormData}>
        <label htmlFor="email">
          Email Address <span style={{ color: "#00f0ff" }}>*</span>
        </label>
        {/* <input type="email" id="email" />   */}
        <span>Used to send course links and materials</span>
      </DataEmail>
      <DataNum formData={formData} setFormData={setFormData}>
        <label htmlFor="whatsAppNum">
          WhatsApp Number <span style={{ color: "#00f0ff" }}>*</span>
        </label>
        {/* <input type="number" id="whatsappNum" /> */}
        <span>Used for updates and tutor communication</span>
      </DataNum>
      <DataSelect formData={formData} setFormData={setFormData}>
        <label htmlFor="country">Country</label>
      </DataSelect>
    </>
  );
}

function Experience({ formData, setFormData }) {
  return (
    <>
      <h3 className="series-1">Experience</h3>
      <DataRadio formData={formData} setFormData={setFormData} />
      <div className="note-card">
        Note: This course is designed for learners with basic computer skills.
      </div>
      <DataTextArea formData={formData} setFormData={setFormData}>
        <label htmlFor="currentXp">Current Skills / Experience</label>
      </DataTextArea>
    </>
  );
}

function Agreement({ formData, setFormData }) {
  return (
    <>
      <h3 className="series-1 agree">Agreement</h3>
      <DataCheckBox formData={formData} setFormData={setFormData} />
    </>
  );
}
