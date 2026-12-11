function About() {
  return (
    <section id="about" className="about-us container py-5">

      <h1 className="text-center text-danger display-4">
        About us
      </h1>

      <h2 className="text-center text-light fw-light display-5">
        We help your business create a responsive website
      </h2>

      <p className="text-center text-light mt-4 mb-4 fs-4">
        New Business provides website design services
        and makes your website responsive.
      </p>

      <p className="text-center text-light mt-4 mb-4 fs-4">
        We provide web development, digital marketing
        and business solutions.
      </p>

      <div className="text-center">
        <a
          id="learn-more"
          href="#contact"
          className="btn btn-primary p-3 fs-3"
        >
          Learn More
        </a>
      </div>

    </section>
  );
}

export default About;