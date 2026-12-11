import { useState } from "react";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header>
      <h1 className="text-center display-1 fw-bold text-success">
        New Business
      </h1>

      <button
        className="btn btn-light fs-3 position-fixed top-0 end-0 m-3"
        onClick={() => setMenuOpen(true)}
      >
        ☰
      </button>

      <div className={`side-menu ${menuOpen ? "active" : ""}`}>
        <button
          className="btn btn-light fs-4 align-self-end"
          onClick={() => setMenuOpen(false)}
        >
          ✕
        </button>

        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>About us</a>
        <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
      </div>
    </header>
  );
}

export default Header;