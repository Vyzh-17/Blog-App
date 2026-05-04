import React, { useRef, useState, useEffect } from 'react';
import { Send } from 'lucide-react';

export default function Contact() {
  const nameInputRef = useRef(null);
  const formRef = useRef(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (nameInputRef.current) {
      nameInputRef.current.focus();
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const nativeFormData = new FormData(formRef.current);
    const email = nativeFormData.get('email');

    if (!email) return;

    setSuccess(true);
    formRef.current.reset();

    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="contact-container">
      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>Send an inquiry to the editorial team.</p>
      </div>

      <form ref={formRef} className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Your Name</label>
          <input
            type="text"
            name="name"
            ref={nameInputRef}
            placeholder="Lakshya"
            className="form-input"
            required
          />
        </div>

        <div className="form-group">
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="laksh@example.com"
            className="form-input"
            required
          />
        </div>

        <div className="form-group">
          <label>Message</label>
          <textarea
            name="message"
            placeholder="How can we help?"
            className="form-input form-textarea"
            required
          />
        </div>

        <button type="submit" className="submit-btn">
          {success ? "Message Sent!" : "Send Message"}
          {!success && <Send size={18} />}
        </button>
      </form>
    </div>
  );
}
