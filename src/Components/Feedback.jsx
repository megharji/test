import React, { useState } from "react";
import "../Styles/Feedback.css";

const Feedback = () => {
  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    first: "",
    last: "",
    address: "",
    country: "",
    email: "",
    phone: "",
  });

  const [errors, setErrors] = useState({});

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Validation
  const validate = () => {
    let err = {};

    if (!form.first.trim()) err.first = "First name required!";
    if (!form.last.trim()) err.last = "Last name required!";
    if (!form.address.trim()) err.address = "Address required!";
    if (!form.country.trim()) err.country = "Country required!";

    if (!form.email.includes("@")) err.email = "Enter a valid e-mail!";
    if (form.phone.length !== 10) err.phone = "Enter a valid number!";

    setErrors(err);

    return Object.keys(err).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    alert("Feedback submitted successfully!");

    // RESET FORM
    setForm({
      first: "",
      last: "",
      address: "",
      country: "",
      email: "",
      phone: "",
    });

    setErrors({});
    setOpen(false);
  };

  return (
    <>
      {/* SIDEBAR BUTTON */}
      <div className="feedback-box">
        <h1>Have A Feedback?</h1>
        <button onClick={() => setOpen(true)}>We're Listening!</button>
      </div>

      {/* FEEDBACK POPUP */}
      {open && (
        <div className="feedback-overlay">
          <div className="feedback-modal">
            <h2>Thank you so much for taking the time!</h2>
            <p>Please provide the below details!</p>

            {/* FIRST NAME */}
            <label>First Name:</label>
            <input
              name="first"
              value={form.first}
              onChange={handleChange}
              placeholder="John"
            />
            {errors.first && <span className="err">{errors.first}</span>}

            {/* LAST NAME */}
            <label>Last Name:</label>
            <input
              name="last"
              value={form.last}
              onChange={handleChange}
              placeholder="Doe"
            />
            {errors.last && <span className="err">{errors.last}</span>}

            {/* ADDRESS */}
            <label>Address:</label>
            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Enter your full Postal Address"
            />
            {errors.address && <span className="err">{errors.address}</span>}

            {/* COUNTRY */}
            <label>Country:</label>
            <input
              name="country"
              value={form.country}
              onChange={handleChange}
              placeholder="India"
            />
            {errors.country && <span className="err">{errors.country}</span>}

            {/* EMAIL */}
            <label>Email ID:</label>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="example@sample.com"
            />
            {errors.email && <span className="err">{errors.email}</span>}

            {/* PHONE */}
            <label>Phone Number:</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="1234567890"
            />
            {errors.phone && <span className="err">{errors.phone}</span>}

            {/* SUBMIT + CLOSE */}
            <button className="submit-btn" onClick={handleSubmit}>
              Submit Feedback
            </button>

            <button className="close-modal" onClick={() => setOpen(false)}>
              ✖
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Feedback;