import { useState } from "react";

const emptyForm = { name: "", email: "", message: "" };

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Please enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = "Please enter a valid email.";
  if (form.message.trim().length < 10) errors.message = "Message must be at least 10 characters.";
  return errors;
}

function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  // One handler for all inputs: uses the input's "name" attribute as the key.
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSent(false);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const foundErrors = validate(form);
    setErrors(foundErrors);

    if (Object.keys(foundErrors).length === 0) {
      setSent(true);
      setForm(emptyForm);
    }
  }

  return (
    <div className="page">
      <h1>Contact Us</h1>

      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
          aria-invalid={Boolean(errors.name)}
          aria-describedby="name-error"
        />
        {errors.name && <p className="field-error" id="name-error">{errors.name}</p>}

        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          aria-invalid={Boolean(errors.email)}
          aria-describedby="email-error"
        />
        {errors.email && <p className="field-error" id="email-error">{errors.email}</p>}

        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          value={form.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby="message-error"
        ></textarea>
        {errors.message && <p className="field-error" id="message-error">{errors.message}</p>}

        <button type="submit">Send message</button>
      </form>

      {sent && <p className="success" role="status">Thank you! Your message was sent.</p>}
    </div>
  );
}

export default Contact;
