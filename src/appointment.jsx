function Appointment() {
  return (
    <section id="appointment" className="appointment-section">
      <div className="appointment-container">

        <div className="appointment-text">
          <p>BOOK YOUR VISIT</p>

          <h2>Reserve Your Luxury Experience</h2>

          <span>
            Schedule your appointment and let our beauty experts
            craft a personalized experience just for you.
          </span>
        </div>

        <div className="appointment-form">

          <input
            type="text"
            placeholder="Full Name"
          />

          <input
            type="tel"
            placeholder="Phone Number"
          />

          <select>
            <option>Select Service</option>
            <option>Hair Styling</option>
            <option>Bridal Makeup</option>
            <option>Skin Care</option>
            <option>Hair Spa</option>
            <option>Nail Art</option>
            <option>Beauty Consultation</option>
          </select>

          <input type="date" />

          <button
            onClick={() => {
              alert(
                "Thank you for choosing Luxe Salon. Our team will contact you shortly."
              );
            }}
          >
            Reserve Appointment
          </button>

        </div>
      </div>
    </section>
  );
}

export default Appointment;