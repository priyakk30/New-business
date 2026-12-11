import { useState } from "react";

function ImageSlider() {
  const images = [
    "https://images.unsplash.com/photo-1497366811353-6870744d04b2",
    "https://images.unsplash.com/photo-1556761175-b413da4baf72",
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  return (
    <section className="container text-center my-5">

      <img
        src={images[currentIndex]}
        alt="Business office"
        className="img-fluid rounded shadow slider-image"
      />

      <div className="d-flex justify-content-between mt-3">
        <button
          className="btn btn-dark rounded-circle"
          onClick={prevImage}
        >
          &#10094;
        </button>

        <button
          className="btn btn-dark rounded-circle"
          onClick={nextImage}
        >
          &#10095;
        </button>
      </div>

    </section>
  );
}

export default ImageSlider;