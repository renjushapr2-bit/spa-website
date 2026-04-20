import "../styles/Service.css";
import service1 from "../assets/couplemassage.jpg";
import service2 from "../assets/spa3.jpg";
import service3 from "../assets/hair care.jpg";
import service4 from "../assets/deep tissue.jpg";
import service5 from "../assets/spa4.jpg";
import service6 from "../assets/head msg.jpg";

function Services() {
  const services = [
    {
      title: "Couple Massage",
      time: "90 min",
      img: service1,
    },
    {
      title: "Facial Therapy",
      time: "60 min",
      img: service2,
    },
    {
      title: "Hair Spa Treatment",
      time: "90 min",
      img: service3,
    },
    {
      title: "Deep Tissue Massage",
      time: "90 min",
      img: service4,
    },
    {
      title: "Beauty Ritual",
      time: "90 min",
      img: service5,
    },
    {
      title: "Head Massage",
      time: "90 min",
      img: service6,
    },
  ];

  return (
    <div className="services-section">

      {/* TOP TITLE */}
      <div className="services-header text-center">
        <p className="services-tag">______WELLNESS THERAPIES______</p>
        <h2 className="services-title">Services That Transform</h2>
      </div>

      {/* CARDS */}
      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            
            <img src={service.img} alt={service.title} />

            <div className="service-content">
              <h3>{service.title}</h3>
              <p>⏱ {service.time}</p>
              <button className="btn-book">Book Now</button>
            </div>

          </div>
        ))}
      </div>

      {/* ✅ VIEW ALL BUTTON */}
  <div className="view-all-wrapper">
    <button className="btn-view-all">View All</button>
  </div>

    </div>
  );
}

export default Services;