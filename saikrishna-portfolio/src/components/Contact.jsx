import React, { useState } from 'react'

const initialForm = { name: '', email: '', subject: '', message: '' }

const Contact = () => {
  const [form, setForm] = useState(initialForm)
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSent(true)
      setForm(initialForm)
      setTimeout(() => setSent(false), 5000)
    }, 1200)
  }

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-grid">
          {/* Left */}
          <div className="fade-up">
            <p className="section-tag">Get In Touch</p>
            <h2 className="section-title">
              Let's <span className="gradient-text">Work Together</span>
            </h2>
            <p className="section-subtitle">
              Have a project in mind or just want to say hi? My inbox is always open —
              I'll get back to you within 24 hours!
            </p>

            <div className="contact-info">
              <div className="glass-card contact-info-item">
                <div className="contact-info-icon">📧</div>
                <div>
                  <div className="contact-info-label">Email</div>
                  <a href="https://mail.google.com/mail/u/0/#inbox" className="contact-info-value">
                    ama.saikrishna6262@gmail.com
                  </a>
                </div>
              </div>
              <div className="glass-card contact-info-item">
  <div className="contact-info-icon">📞</div>
  <div>
    <div className="contact-info-label">Phone</div>
    <a href="tel:7730876262" className="contact-info-value">
      7730876262
    </a>
  </div>
</div>
              <div className="glass-card contact-info-item">
                <div className="contact-info-icon">🔗</div>
                <div>
                  <div className="contact-info-label">LinkedIn</div>
                  <a
                    href="https://www.linkedin.com/in/ama-saimanikrishna-4590513ba"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-info-value"
                    id="contact-linkedin"
                  >
                    ama-saimanikrishna
                  </a>
                </div>
              </div>
              <div className="glass-card contact-info-item">
                <div className="contact-info-icon">📍</div>
                <div>
                  <div className="contact-info-label">Location</div>
                  <span className="contact-info-value">Hyderabad, Telangana</span>
                </div>
              </div>
              <div className="glass-card contact-info-item">
                <div className="contact-info-icon">⏰</div>
                <div>
                  <div className="contact-info-label">Response Time</div>
                  <span className="contact-info-value">Within 24 Hours</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="fade-up">
            <form className="glass-card contact-form" onSubmit={handleSubmit} id="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className="form-control"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className="form-control"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  className="form-control"
                  placeholder="Project Inquiry..."
                  value={form.subject}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  className="form-control"
                  placeholder="Tell me about your project or just say hello..."
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>
              {sent && (
                <div className="form-success">
                  ✅ Message sent! I'll get back to you soon.
                </div>
              )}
              <button
                type="submit"
                className="btn-primary form-submit"
                id="contact-submit"
                disabled={loading}
              >
                {loading ? '⏳ Sending...' : '🚀 Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
