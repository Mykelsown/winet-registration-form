import { useState } from "react";

function updateFormDataSingleChild(e, updater, children) {
  const name = children.props.htmlFor;
  updater((prevData) => ({ ...prevData, [name]: e.target.value }));
}

export function DataText({ formData, setFormData, children }) {
  return (
    <div className="data">
      {children}
      <input
        type="text"
        defaultValue={formData[children.props.htmlFor]}
        onChange={(e) => updateFormDataSingleChild(e, setFormData, children)}
        id={children.props.htmlFor}
      />
    </div>
  );
}

export function DataEmail({ formData, setFormData, children }) {
  function updateFormData(e, updater, children) {
    const name = children.at(0).props.htmlFor;
    updater((prevData) => ({ ...prevData, [name]: e.target.value }));
  }

  return (
    <div className="data">
      {children.at(0)}
      <input
        type="email"
        defaultValue={formData[children.at(0).props.htmlFor]}
        onChange={(e) => updateFormData(e, setFormData, children)}
        id={children.at(0).props.htmlFor}
      />
      {children.at(1)}
    </div>
  );
}

export function DataNum({ formData, setFormData, children }) {
  function updateFormData(e, updater, children) {
    const name = children.at(0).props.htmlFor;
    updater((prevData) => ({ ...prevData, [name]: e.target.value }));
  }

  return (
    <div className="data">
      {children.at(0)}
      <input
        type="number"
        defaultValue={formData[children.at(0).props.htmlFor]}
        onChange={(e) => updateFormData(e, setFormData, children)}
        id={children.at(0).props.htmlFor}
      />
      {children.at(1)}
    </div>
  );
}

export function DataSelect({ formData, setFormData, children }) {
  return (
    <div className="data">
      {children}
      <select
        name="country"
        defaultValue={formData[children.props.htmlFor]}
        onChange={(e) => updateFormDataSingleChild(e, setFormData, children)}
        id={children.props.htmlFor}
      >
        <option value="select-country" disabled>
          Select country
        </option>
        <option value="Nigeria">Nigeria</option>
        <option value="Ghana">Ghana</option>
        <option value="Kenya">Kenya</option>
        <option value="South-Africa">South Africa</option>
        <option value="others">Others</option>
      </select>
    </div>
  );
}

export function DataRadio({ formData, setFormData }) {

  return (
    <div className="data">
      <p>
        Do you have prior computer knowledge?
        <span style={{ color: "#00f0ff" }}> *</span>
      </p>
      <div>
        <label htmlFor="experienceYes" className="xp-styling">
          <input
            type="radio"
            name="xp"
            id="experienceYes"
            defaultChecked={formData.experienced}
            onClick={(e) => {
              setFormData((prevData) => ({
                ...prevData,
                experienced: true,
              }));
            }}
          />
          <p>Yes</p>
        </label>
        <label htmlFor="experienceNo" className="xp-styling">
          <input
            type="radio"
            name="xp"
            id="experienceNo"
            defaultChecked={formData.experienced}
            onClick={(e) => {
              setFormData((prevData) => ({
                ...prevData,
                experienced: false,
              }));
            }}
          />
          <p>No</p>
        </label>
      </div>
    </div>
  );
}

export function DataTextArea({ formData, setFormData, children }) {
  return (
    <div className="data">
      {children}
      <textarea
        name="current-skills"
        defaultValue={formData[children.props.htmlFor]}
        onChange={(e) => updateFormDataSingleChild(e, setFormData, children)}
        id={children.props.htmlFor}
        className="current-skills"
        placeholder="Breifly describe your current skill with computers/design"
      ></textarea>
    </div>
  );
}

export function DataCheckBox({ formData, setFormData }) {
  return (
    <div className="data">
      <label htmlFor="agreeCommunication">
        <input
          type="checkbox"
          defaultChecked={formData.agreeCommunication}
          onClick={(e) => {
            setFormData((prevData) => ({
              ...prevData,
              agreeCommunication: !e.target.defaultChecked,
            }));
          }}
          id="agreeCommunication"
        />
        <span>
          I agree to receive course communication via Email and WhatsApp
        </span>
      </label>
    </div>
  );
}
