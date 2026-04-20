import "../styles/experience.css";
import {
  FaMapMarkerAlt,
  FaUserCheck,
  FaSpa,
  FaShower,
  FaFlask,
  FaLeaf
} from "react-icons/fa";

import img1 from "../assets/spa1.jpg";
import img2 from "../assets/therapist.jpg";
import img3 from "../assets/spa5.jpg";
import img4 from "../assets/shower.jpg";
import img5 from "../assets/spa2.jpg";
import img6 from "../assets/spa6.jpg";

function Experience() {
  const data = [
    { title: "100+ Spa Locations", icon: <FaMapMarkerAlt />, img: img1 },
    { title: "Certified Therapists", icon: <FaUserCheck />, img: img2 },
    { title: "Commitment to Hygiene", icon: <FaSpa />, img: img3 },
    { title: "Ensuite Steam/Shower", icon: <FaShower />, img: img4 },
    { title: "Quality Products", icon: <FaFlask />, img: img5 },
    { title: "Researched Therapies", icon: <FaLeaf />, img: img6 },
  ];

  return (
    <div className="experience-section">

      <h2 className="experience-title">
        Elevate Your Spa Experience
      </h2>

      <div className="experience-grid">
        {data.map((item, index) => (
          <div
            className="experience-card"
            key={index}
            style={{ backgroundImage: `url(${item.img})` }}
          >
            <div className="overlay"></div>

            <div className="experience-content">
              <div className="icon">{item.icon}</div>
              <p>{item.title}</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Experience;