import { useState } from "react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="page">
      <h1>Contact Me</h1>
      <p>Send me a message using the form below.</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input type="text" placeholder="Your name" required />
        </label>

        <label>
          Email
          <input type="email" placeholder="Your email" required />
        </label>

        <label>
          Message
          <textarea placeholder="Write your message here..." required />
        </label>

        <button type="submit">Send Message</button>
      </form>

      {submitted && (
        <p className="success-message">
          Thank you! Your message has been received.
        </p>
      )}
    </section>
  );
}

export default Contact;