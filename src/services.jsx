function Services() {
  const services = [
    {
      title: "Hair Styling",
      desc: "Luxury cuts and personalized styling."
    },
    {
      title: "Bridal Makeup",
      desc: "Elegant bridal looks crafted by experts."
    },
    {
      title: "Hair Spa",
      desc: "Deep nourishment and revitalization."
    },
    {
      title: "Skin Therapy",
      desc: "Premium skincare treatments."
    },
    {
      title: "Nail Art",
      desc: "Stylish and elegant nail designs."
    },
    {
      title: "Beauty Consultation",
      desc: "Personalized beauty guidance."
    }
  ];

  return (
    <section id="services" className="services-section">

      <div className="services-header">
        <p>OUR SERVICES</p>
        <h2>Luxury Beauty Experiences</h2>
      </div>

      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Services;