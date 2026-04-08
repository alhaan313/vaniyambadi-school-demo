"use client";

import { useState } from "react";

const initialState = {
  parentName: "",
  phone: "",
  childGrade: "",
  message: "",
};

export default function EnquiryForm() {
  const [formData, setFormData] = useState(initialState);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!formData.parentName || !formData.phone || !formData.childGrade) {
      setStatus("error");
      setError("Please fill in all required fields before submitting.");
      return;
    }

    setStatus("success");
    setError("");
    setFormData(initialState);
  }

  return (
    <form className="lead-form" onSubmit={handleSubmit} noValidate>
      <h3>Submit Your Enquiry</h3>
      <div className="form-row">
        <label className="field">
          <span className="field-label">
            Parent / Guardian Name <span style={{ color: "var(--error)" }}>*</span>
          </span>
          <input
            autoComplete="name"
            name="parentName"
            onChange={handleChange}
            placeholder="Enter your full name"
            required
            type="text"
            value={formData.parentName}
          />
        </label>
        <label className="field">
          <span className="field-label">
            Phone Number <span style={{ color: "var(--error)" }}>*</span>
          </span>
          <input
            autoComplete="tel"
            inputMode="tel"
            name="phone"
            onChange={handleChange}
            placeholder="Enter your mobile number"
            required
            type="tel"
            value={formData.phone}
          />
        </label>
      </div>
      <div className="form-row">
        <label className="field">
          <span className="field-label">
            Grade Interested In <span style={{ color: "var(--error)" }}>*</span>
          </span>
          <select
            name="childGrade"
            onChange={handleChange}
            required
            value={formData.childGrade}
          >
            <option value="">Select grade</option>
            <option value="Pre-Primary">Pre-Primary (Nursery — KG)</option>
            <option value="Primary">Primary (Grades 1 — 5)</option>
            <option value="Middle School">Middle School (Grades 6 — 8)</option>
            <option value="Secondary">Secondary (Grades 9 — 10)</option>
            <option value="Senior Secondary">Senior Secondary (Grades 11 — 12)</option>
          </select>
        </label>
        <label className="field">
          <span className="field-label">Message (Optional)</span>
          <textarea
            name="message"
            onChange={handleChange}
            placeholder="Tell us what you'd like to know"
            rows="4"
            value={formData.message}
          />
        </label>
      </div>
      <button className="btn btn-primary btn-block" type="submit">
        Request a Callback
      </button>
      <p className="form-note">
        Our admissions team typically responds within one working day.
      </p>
      {status === "error" ? <p className="form-error">{error}</p> : null}
      {status === "success" ? (
        <p className="form-success">
          ✓ Enquiry received! Our admissions team will contact you shortly.
        </p>
      ) : null}
    </form>
  );
}
