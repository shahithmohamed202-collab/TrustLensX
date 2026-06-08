import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "", phone: "" });
  const [status, setStatus] = useState("");

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("Please complete all required fields.");
      return;
    }

    if (import.meta.env.VITE_EMAILJS_SERVICE_ID && import.meta.env.VITE_EMAILJS_TEMPLATE_ID && import.meta.env.VITE_EMAILJS_USER_ID) {
      try {
        await emailjs.send(
          import.meta.env.VITE_EMAILJS_SERVICE_ID,
          import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
          form,
          import.meta.env.VITE_EMAILJS_USER_ID,
        );
        setStatus("Message sent successfully. We'll reach out shortly.");
      } catch {
        setStatus("Unable to send email yet. Please try again later.");
      }
      return;
    }

    setStatus("Contact form ready. Add EmailJS keys to .env to send real email notifications.");
  };

  return (
    <div className="page-shell contact-page">
      <motion.header
        className="page-hero glass-card"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div>
          <span className="eyebrow">Phase 14 • Contact</span>
          <h1>Contact the LifeMap Team</h1>
          <p>Professional support, product questions, and architecture requests for your travel growth.</p>
        </div>
      </motion.header>

      <section className="section-panel glass-card contact-panel">
        <div className="contact-info">
          <h2>Reach out</h2>
          <p>Connect over email, LinkedIn, or GitHub and start building your travel platform edge.</p>
          <div className="contact-links">
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
            <a href="mailto:contact@lifemap.ai">contact@lifemap.ai</a>
            <a href="tel:+919999999999">+91 99999 99999</a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" />
          <input name="email" value={form.email} onChange={handleChange} placeholder="Email address" />
          <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone number" />
          <textarea name="message" value={form.message} onChange={handleChange} placeholder="How can we help?" rows={5} />
          <button className="primary-btn" type="submit">Send Request</button>
          {status ? <p className="form-message">{status}</p> : null}
        </form>
      </section>
    </div>
  );
}
