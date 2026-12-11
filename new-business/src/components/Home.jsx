function Home() {
  return (
    <section id="home" className="home-page">

      <h1 className="text-center text-info fw-bold">
        Welcome to our business
      </h1>

      <h2 className="text-center text-light display-2">
        Grow your business with us
      </h2>

      <p className="text-center text-light fs-3">
        We provide business solutions to help you grow and succeed.
      </p>

      <a
        id="get-start"
        href="#contact"
        className="btn btn-success p-3 fs-3"
      >
        Get started
      </a>

    </section>
  );
}

export default Home;