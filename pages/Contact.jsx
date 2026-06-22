import { useRef } from "react";

function Contact() {
  const nameRef = useRef();
  const emailRef = useRef();
  const messageRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !nameRef.current.value ||
      !emailRef.current.value ||
      !messageRef.current.value
    ) {
      alert("Please fill all fields");
      return;
    }

    alert(
      `Thank you ${nameRef.current.value}! We have received your message.`
    );

    nameRef.current.value = "";
    emailRef.current.value = "";
    messageRef.current.value = "";
  };

  return (
    <div className="contact-page">

      {/* Header */}
      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>
          We'd love to hear from you. Whether you have questions
          about bookings, travel packages, or support, our team
          is here to help.
        </p>
      </div>

      <div className="contact-container">

        {/* Contact Form */}
        <div className="contact-form-card">
          <h2>Send Us a Message</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Full Name"
              ref={nameRef}
            />

            <input
              type="email"
              placeholder="Email Address"
              ref={emailRef}
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              ref={messageRef}
            ></textarea>

            <button type="submit">
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Details */}
        <div className="contact-info-card">
          <h2>Get In Touch</h2>

          <div className="info-item">
            <h4>📍 Office Address</h4>
            <p>
              123 Travel Street,
              Tourism District,
              Chennai, Tamil Nadu, India
            </p>
          </div>

          <div className="info-item">
            <h4>📞 Phone</h4>
            <p>+91 98765 43210</p>
          </div>

          <div className="info-item">
            <h4>📧 Email</h4>
            <p>support@travelease.com</p>
          </div>

          <div className="info-item">
            <h4>🕒 Working Hours</h4>
            <p>
              Monday - Saturday
              <br />
              9:00 AM - 8:00 PM
            </p>
          </div>

          <div className="info-item">
            <h4>🌐 Follow Us</h4>
            <p>
              Facebook | Instagram | Twitter | LinkedIn
            </p>
          </div>
        </div>

      </div>

      {/* FAQ Section */}
      <div className="faq-section">
        <h2>Frequently Asked Questions</h2>

        <div className="faq-card">
          <h4>How can I modify my booking?</h4>
          <p>
            You can contact our support team or log in to your account
            to manage your bookings.
          </p>
        </div>

        <div className="faq-card">
          <h4>Do you provide international travel packages?</h4>
          <p>
            Yes, we offer customized domestic and international
            travel packages.
          </p>
        </div>

        <div className="faq-card">
          <h4>Is customer support available 24/7?</h4>
          <p>
            Yes, our travel assistance team is available around
            the clock for urgent travel needs.
          </p>
        </div>
      </div>

    </div>
  );
}

export default Contact;