
import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">

      <h2>Let's Plan Your Next Adventure</h2>

      <p>
        Have a travel question or want to collaborate? I'd love to hear from you!
      </p>

      <form className="contact-form">

        <input
          type="text"
          placeholder="Your Name"
        />

        <input
          type="email"
          placeholder="Your Email"
        />

        <input
          type="text"
          placeholder="Destination"
        />

        <textarea
          rows="6"
          placeholder="Write your message..."
        ></textarea>

        <button>Send Message</button>

      </form>

    </section>
  );
}

export default Contact;