import "./App.css";
import Services from "./services";
import Stats from "./stats";
import Gallery from "./gallery";
import Testimonial from "./testimonial";
import Appointment from "./appointment";
import About from "./about";
import Contact from "./contact";
import Footer from "./footer";

function App() {
  return (
    <>
      <div className="hero">
        <nav className="navbar">
          <h2>LUXE SALON</h2>

          <div>
            <a href="#">Home</a>

            <a href="#services">Services</a>

            <a href="#gallery">Gallery</a>

            <a href="#about">About</a>

            <a href="#contact">Contact</a>
          </div>
        </nav>

        <div className="hero-content">
          <p
            style={{
              color: "#d4af37",
              letterSpacing: "3px",
              marginBottom: "15px",
              fontWeight: "500",
            }}
          >
            PREMIUM BEAUTY STUDIO
          </p>

          <h1>
            Crafting
            <br />
            Timeless Beauty
          </h1>

          <p>
            Experience luxury hair styling, bridal artistry,
            skincare treatments, and beauty services designed
            to elevate your confidence.
          </p>

          <div
            style={{
              display: "flex",
              gap: "20px",
              marginTop: "35px",
            }}
          >
            <button
              onClick={() =>
                document
                  .getElementById("appointment")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Book Appointment
            </button>

            <button
              onClick={() =>
                document
                  .getElementById("services")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              style={{
                background: "transparent",
                border: "1px solid #d4af37",
                color: "#d4af37",
              }}
            >
              Explore Services
            </button>
          </div>
        </div>
      </div>

      <Services />
      <Stats />
      <Gallery />
      <Testimonial />
      <Appointment />
      <About />
      <Contact />
      <Footer />
    </>
  );
}

export default App;