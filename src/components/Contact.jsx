
import './Contact.css'

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Contact Me</h2>
      <p>If you have a question or want to work together, feel free to contact me.</p>

      <div className="contact-info">
        <p>Email: ravshanxon@example.com</p>
        <p>Location: Uzbekistan</p>
      </div>

      <form className="contact-form">
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <textarea placeholder="Your Message"></textarea>
        <button type="button">Send Message</button>
      </form>
    </section>
  )
}

export default Contact
