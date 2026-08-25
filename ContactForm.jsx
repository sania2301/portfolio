// ContactForm.jsx
// Simple React contact form:
//  - Captures name, email, contact number, message, address
//  - Frontend validation: name, email, message required + email must contain "@"
//  - Calls the Express POST /contact endpoint
//  - Shows a success or error message based on the backend's response

import { useState } from "react";
import axios from "axios";

// Change this if your backend runs on a different port
const API_URL = "http://localhost:5000/contact";

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contactNumber: "",
    message: "",
    address: "",
  });

  const [status, setStatus] = useState({
    type: null, // "success" | "error" | null
    message: "",
    errors: [],
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ---- Frontend validation (Task requirement) ----
  // Form should NOT submit if name, email, or message are empty,
  // and email must contain the "@" symbol.
  const validateForm = () => {
    const errors = [];

    if (!formData.name.trim()) {
      errors.push("Name is required.");
    }
    if (!formData.email.trim()) {
      errors.push("Email is required.");
    } else if (!formData.email.includes("@")) {
      errors.push("Email must contain an '@' symbol.");
    }
    if (!formData.message.trim()) {
      errors.push("Message is required.");
    }

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Clear any previous status before a new attempt
    setStatus({ type: null, message: "", errors: [] });

    // Run frontend validation first — stop here if it fails
    const validationErrors = validateForm();
    if (validationErrors.length > 0) {
      setStatus({
        type: "error",
        message: "Please fix the following before submitting:",
        errors: validationErrors,
      });
      return; // do NOT call the backend if frontend validation fails
    }

    setIsSubmitting(true);

    try {
      const response = await axios.post(API_URL, formData);

      // Backend responded with success
      setStatus({
        type: "success",
        message: response.data.message || "Submitted successfully!",
        errors: [],
      });

      // Reset the form after a successful submission
      setFormData({
        name: "",
        email: "",
        contactNumber: "",
        message: "",
        address: "",
      });
    } catch (error) {
      // Backend responded with an error (400 validation or 500 server error)
      if (error.response && error.response.data) {
        setStatus({
          type: "error",
          message: error.response.data.message || "Submission failed.",
          errors: error.response.data.errors || [],
        });
      } else {
        // Network error — backend not reachable at all
        setStatus({
          type: "error",
          message:
            "Could not reach the server. Please check your connection and try again.",
          errors: [],
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Contact Us</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <label style={styles.label}>
          Name *
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            style={styles.input}
            placeholder="Your full name"
          />
        </label>

        <label style={styles.label}>
          Email *
          <input
            type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
            style={styles.input}
            placeholder="you@example.com"
          />
        </label>

        <label style={styles.label}>
          Contact Number
          <input
            type="text"
            name="contactNumber"
            value={formData.contactNumber}
            onChange={handleChange}
            style={styles.input}
            placeholder="03XX-XXXXXXX"
          />
        </label>

        <label style={styles.label}>
          Message *
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            style={{ ...styles.input, height: "100px" }}
            placeholder="How can we help you?"
          />
        </label>

        <label style={styles.label}>
          Address
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            style={styles.input}
            placeholder="Optional"
          />
        </label>

        <button type="submit" disabled={isSubmitting} style={styles.button}>
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>
      </form>

      {/* Success message */}
      {status.type === "success" && (
        <div style={styles.successBox}>{status.message}</div>
      )}

      {/* Error message(s) */}
      {status.type === "error" && (
        <div style={styles.errorBox}>
          <p style={{ margin: 0, fontWeight: "bold" }}>{status.message}</p>
          {status.errors.length > 0 && (
            <ul style={{ margin: "8px 0 0 0", paddingLeft: "20px" }}>
              {status.errors.map((err, idx) => (
                <li key={idx}>{err}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "480px",
    margin: "40px auto",
    padding: "24px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    fontFamily: "Arial, sans-serif",
  },
  heading: {
    textAlign: "center",
    marginBottom: "16px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  label: {
    display: "flex",
    flexDirection: "column",
    fontSize: "14px",
    fontWeight: "600",
    color: "#333",
    gap: "6px",
  },
  input: {
    padding: "10px",
    fontSize: "14px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    fontFamily: "inherit",
  },
  button: {
    padding: "12px",
    fontSize: "15px",
    fontWeight: "bold",
    color: "#fff",
    backgroundColor: "#2563eb",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  successBox: {
    marginTop: "16px",
    padding: "12px",
    backgroundColor: "#dcfce7",
    color: "#166534",
    border: "1px solid #86efac",
    borderRadius: "4px",
  },
  errorBox: {
    marginTop: "16px",
    padding: "12px",
    backgroundColor: "#fee2e2",
    color: "#991b1b",
    border: "1px solid #fca5a5",
    borderRadius: "4px",
  },
};

export default ContactForm;
