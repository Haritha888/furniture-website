import "./Contact.css";

const Contact = () => {
  return (

    <div className="contact-page">

      <h1>Contact Us</h1>

      <p>
        We'd love to hear from you.
      </p>

      <div className="contact-container">

        <div className="contact-info">

          <h3>Email</h3>
          <p>info@vkfurnitures.com</p>

          <h3>Phone</h3>
          <p>+91 9876543210</p>

          <h3>Location</h3>
          <p>Hyderabad, India</p>

        </div>

        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
          ></textarea>

          <button>
            Send Message
          </button>

        </form>

      </div>

    </div>

  );
};

export default Contact;