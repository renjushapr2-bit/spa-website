
import "../styles/Home.css";
import spaImg from "../assets/spa1.jpg"; // make sure path is correct

function Hero() {
  return (
    <div className="hero-container">
      
      {/* LEFT CONTENT */}
      <div className="hero-left">
        <p className="hero-tagline">Feeling the Summer Burn?</p>

        <h1 className="hero-heading">
          Hit the reset button with a <span>SOOTHING</span><br />
          spa escape that melts the heat away.
        </h1>

        <button className="btn-rose ">
          Book Appointment
        </button>
      </div>

      {/* RIGHT IMAGE */}
      <div className="hero-image-wrapper">
        <img src={spaImg} alt="Spa" />
      </div>

    </div>
  );
}

export default Hero;