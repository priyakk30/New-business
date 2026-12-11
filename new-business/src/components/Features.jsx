function Features() {
  const features = [
    "Modern technology",
    "Professional services",
    "Customer focused",
    "Reliable support",
    "Quick services"
  ];

  return (
    <section className="choose container py-5">

      <h1 className="text-center text-danger display-4">
        WHY CHOOSE US
      </h1>

      <h2 className="text-center text-light display-5 mb-4">
        Simple solutions. Real results.
      </h2>

      <div className="features">
        <ol className="fs-4">
          {features.map((feature, index) => (
            <li key={index} className="mb-3">
              {feature}
            </li>
          ))}
        </ol>
      </div>

    </section>
  );
}

export default Features;