import { useState } from "react";
import "./contactPage.scss";

function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(form.subject);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    );

    window.location.href = `mailto:your-email@example.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="contactPage">
      <div className="contactHeader">
        <span>GET IN TOUCH</span>
        <h1>Let's Start a Conversation.</h1>
        <p>
          Have a question about a property or need help? We'd love to hear from
          you.
        </p>
      </div>

      <div className="contactContent">
        <div className="contactInfo">
          <h2>Contact Information</h2>
          <p>Reach out to us and we'll be happy to help.</p>

          <div className="infoItem">
            <span>Email</span>
            <strong>your-email@example.com</strong>
          </div>

          <div className="infoItem">
            <span>Location</span>
            <strong>Myanmar</strong>
          </div>

          <div className="infoItem">
            <span>Website</span>
            <strong>MyanEstate</strong>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={form.subject}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Write your message..."
            value={form.message}
            onChange={handleChange}
            rows="6"
            required
          />

          <button type="submit">Send Message →</button>
        </form>
      </div>
    </div>
  );
}

export default ContactPage;
