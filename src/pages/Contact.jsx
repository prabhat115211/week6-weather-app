import { useState } from 'react';

// Initial (and reset) values for the form fields.
const EMPTY_FORM = { name: '', email: '', message: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Pure function: takes the form values and returns an object of error messages (empty if valid).
function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Enter your name.';
  if (!values.email.trim()) errors.email = 'Enter your email address.';
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Enter an email address like name@example.com.';
  if (values.message.trim().length < 10) errors.message = 'Write a message of at least 10 characters.';
  return errors;
}

// Controlled form: React state holds every field value, so React is the single source of truth.
export default function Contact() {
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // One handler serves all three fields: the input's `name` attribute selects which value to update.
  const handleChange = (event) => {
    const { name, value } = event.target;
    // Functional update + spread keeps the other fields unchanged.
    setValues((previous) => ({ ...previous, [name]: value }));
    setSubmitted(false);
  };

  // Validate first; only show the success message when there are no errors.
  const handleSubmit = (event) => {
    event.preventDefault(); // stop the browser from reloading the page
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      // There is no backend. A real app would POST `values` to an API here.
      setSubmitted(true);
      setValues(EMPTY_FORM);
    }
  };

  return (
    <section aria-labelledby="contact-title">
      <h1 id="contact-title">Contact</h1>
      <p className="lead">Questions or feedback about the app? Send a message.</p>

      {submitted && (
        <p className="notice notice--success" role="status">
          Thanks, your message has been recorded.
        </p>
      )}

      {/* noValidate turns off the browser's own popups so our accessible messages are used instead. */}
      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          {/* Each label's htmlFor matches its input's id, which explicitly pairs them for assistive technology. */}
          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            // aria-invalid marks the field as wrong; aria-describedby links it to its error text.
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
          />
          {errors.name && (
            <p id="contact-name-error" className="field__error">
              {errors.name}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
          />
          {errors.email && (
            <p id="contact-email-error" className="field__error">
              {errors.email}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            rows="6"
            value={values.message}
            onChange={handleChange}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
          />
          {errors.message && (
            <p id="contact-message-error" className="field__error">
              {errors.message}
            </p>
          )}
        </div>

        <button type="submit" className="button">
          Send message
        </button>
      </form>
    </section>
  );
}
