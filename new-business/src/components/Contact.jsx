

function Contact() {
  return (
    <section id="contact" className="container py-5">

      <h1 className="text-center text-danger display-4">
        Contact Us
      </h1>

      <h2 className="text-center text-light display-2">
        Let's work together
      </h2>

      <p className="text-center text-light fs-3">
        How can we help you?
      </p>

      <form
        action="https://formsubmit.co/kavikk3027@gmail.com"
        method="POST"
        className="contact-form d-flex flex-column gap-3 align-items-center"
      >

        <input
          type="hidden"
          name="_subject"
          value="New Business - New Contact Message"
        />
        <input
          type="hidden"
          name="_next"
          value="https://new-business-neon.vercel.app/success.html" 
        />

        <label htmlFor="name">Enter your name:</label>
        <input
          className="form-control w-75"
          type="text"
          id="name"
          name="name"
          placeholder="Your Name"
          required
        />

        <label htmlFor="email">Enter your mail id:</label>
        <input
          className="form-control w-75"
          type="email"
          id="email"
          name="email"
          placeholder="Your Mail Id"
          required
        />

        <label htmlFor="message">Enter your message:</label>
        <textarea
          className="form-control w-75"
          id="message"
          name="message"
          placeholder="Your Message"
          rows="5"
          required
        />

        <button type="submit" className="btn btn-primary">
          Send Message
        </button>

      </form>
    </section>
  );
}

export default Contact;