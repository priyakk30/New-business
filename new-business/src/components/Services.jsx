function Services() {
  return (
    <section id="services" className="container py-5">

      <h1 className="text-center text-danger display-4">
        WHAT WE DO
      </h1>

      <h2 className="text-center text-light display-5 mb-4">
        Our Services
      </h2>

      <div className="row text-center g-4">

        <div className="col-md-4">
          <div className="service-card p-4">
            <h3>Web Development</h3>
            <p>We create modern and responsive websites.</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="service-card p-4">
            <h3>Digital Marketing</h3>
            <p>We help businesses grow their online presence.</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="service-card p-4">
            <h3>Business Solutions</h3>
            <p>We provide solutions for business growth.</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Services;