import { useState } from "react";
import axios from "axios";

const Contact = () => {
  const [formData, setFormData] = useState({ email: "", name: "", message: "" });
  const [status, setStatus] = useState("");
  const API_URI = import.meta.env.VITE_API_URL;

  const handleChange = (event) => {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!API_URI) {
      setStatus("The contact endpoint is not configured yet.");
      return;
    }

    setStatus("Sending…");

    try {
      const response = await axios.post(`${API_URI}/api/contact`, formData, {
        headers: { "Content-Type": "application/json" },
      });
      setStatus(response.data.message || "Message sent successfully.");
      setFormData({ email: "", name: "", message: "" });
    } catch (error) {
      setStatus(
        typeof error.response?.data?.error === "string"
          ? error.response.data.error
          : "Message could not be sent. Please use email instead."
      );
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Name
        <input
          name="name"
          type="text"
          required
          autoComplete="name"
          value={formData.name}
          onChange={handleChange}
        />
      </label>

      <label>
        Email
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          value={formData.email}
          onChange={handleChange}
        />
      </label>

      <label className="contact-message">
        Message
        <textarea
          name="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
        />
      </label>

      <div className="contact-form-footer">
        <button className="button" type="submit">Send message</button>
        <p role="status" aria-live="polite">{status}</p>
      </div>
    </form>
  );
};

export default Contact;
