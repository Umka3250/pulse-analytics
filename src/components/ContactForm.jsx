import { useState } from 'react';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(fields) {
  const errors = {};
  if (!fields.name.trim()) errors.name = 'Name is required.';
  if (!fields.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_RE.test(fields.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!fields.message.trim()) errors.message = 'Message cannot be empty.';
  return errors;
}

export default function ContactForm() {
  const [fields, setFields] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(fields);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-center mb-5"
            >
              <span className="section-tag">Contact</span>
              <h2 className="section-title">Let's talk</h2>
              <p className="section-subtitle">Have questions? We'll get back to you within 24 hours.</p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {submitted ? (
                <div className="success-box text-center">
                  <div className="success-icon">✓</div>
                  <h3>Message sent!</h3>
                  <p>We'll be in touch shortly.</p>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-group mb-4">
                    <label htmlFor="name" className="form-label-custom">Your name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className={`form-input-custom ${errors.name ? 'input-error' : ''}`}
                      placeholder="Jane Smith"
                      value={fields.name}
                      onChange={handleChange}
                    />
                    {errors.name && <span className="error-msg">{errors.name}</span>}
                  </div>

                  <div className="form-group mb-4">
                    <label htmlFor="email" className="form-label-custom">Work email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className={`form-input-custom ${errors.email ? 'input-error' : ''}`}
                      placeholder="jane@company.com"
                      value={fields.email}
                      onChange={handleChange}
                    />
                    {errors.email && <span className="error-msg">{errors.email}</span>}
                  </div>

                  <div className="form-group mb-4">
                    <label htmlFor="message" className="form-label-custom">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      className={`form-input-custom ${errors.message ? 'input-error' : ''}`}
                      placeholder="Tell us about your use case..."
                      value={fields.message}
                      onChange={handleChange}
                    />
                    {errors.message && <span className="error-msg">{errors.message}</span>}
                  </div>

                  <button type="submit" className="btn-primary-custom w-100">
                    Send message
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
