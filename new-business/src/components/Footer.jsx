function Footer() {
  return (
    <footer className="bg-white text-dark w-100">

      <h3 className="text-center fw-bold p-3">
        New Business
      </h3>

      <div className="d-flex flex-column gap-3 p-3">

        <a href="#home">Home</a>
        <a href="#about">About us</a>
        <a href="#services">Services</a>
        <a href="#contact">Contact</a>

      </div>

      <p className="text-center fs-6 pb-3">
        &copy; 2026 New Business. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;