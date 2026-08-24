function Testimonials() {
  const reviews = [
    {
      name: "Priya Sharma",
      review:
        "The bridal makeover exceeded every expectation. Absolutely luxurious experience."
    },
    {
      name: "Ananya Rao",
      review:
        "The team was professional, welcoming and incredibly talented."
    },
    {
      name: "Meera Kapoor",
      review:
        "The best salon experience I've ever had. Elegant service from start to finish."
    }
  ];

  return (
    <section className="testimonials-section">

      <div className="testimonials-header">
        <p>CLIENT TESTIMONIALS</p>
        <h2>What Our Clients Say</h2>
      </div>

      <div className="testimonial-grid">

        {reviews.map((review, index) => (
          <div className="testimonial-card" key={index}>

            <div className="stars">
              ★★★★★
            </div>

            <p>{review.review}</p>

            <h4>{review.name}</h4>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Testimonials;