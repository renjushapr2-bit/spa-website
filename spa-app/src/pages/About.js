import React from "react";
import img from "../assets/mission.jpg";
 // make sure path is correct

function About() {
  return (
    <div style={styles.container}>
      
      {/* HERO SECTION */}
      <div style={styles.hero}>
        <h1 style={styles.heading}>About Spa Time 🌿</h1>
        <p style={styles.subText}>
          Relax. Refresh. Rejuvenate.
        </p>
      </div>

      {/* ABOUT CONTENT */}
      <div style={styles.section}>
        <div style={styles.textBox}>
          <h2>Who We Are</h2>
          <p>
            At Spa Time, we create a peaceful environment where you can escape
            stress and reconnect with your inner calm. Our expert therapists
            provide personalized treatments designed to relax your body and mind.
          </p>
        </div>

        <img
          src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874"
          alt="spa"
          style={styles.image}
        />
      </div>

      {/* Mission Statement */}
      <div style={styles.section}>
        <div style={styles.textBox}>
          <h2>Our Mission</h2>
          <p>
            At Spa Time, our goal is to create a peaceful and rejuvenating experience for every visitor. We aim to provide high-quality therapy and massage services that help reduce stress, improve well-being, and promote a healthier lifestyle. Through a calm environment and expert care, we strive to make relaxation accessible and meaningful for everyone who chooses us.
          </p>
        </div>

        <img
          src={img}
          alt="spa"
          style={styles.image}
        />
      </div>

      

      {/* WHY CHOOSE US */}
      <div style={styles.whySection}>
        <h2>Why Choose Us?</h2>
        <ul style={styles.list}>
          <li>✔ Professional therapists</li>
          <li>✔ Clean and peaceful environment</li>
          <li>✔ Affordable pricing</li>
          <li>✔ Personalized treatments</li>
        </ul>
      </div>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
  },

  hero: {
    background: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1507652313519-d4e9174996dd')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    color: "#fff",
    padding: "100px 20px",
    textAlign: "center",
  },

  heading: {
    fontSize: "40px",
    marginBottom: "10px",
  },

  subText: {
    fontSize: "18px",
  },

  section: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-around",
    padding: "40px",
    flexDirection: "row-reverse",
  },

  textBox: {
    maxWidth: "500px",
  },

  image: {
    width: "400px",
    borderRadius: "10px",
  },

  whySection: {
    padding: "40px",
    textAlign: "center",
    backgroundColor: "#eaf4ea",
  },

  list: {
    listStyle: "none",
    padding: 0,
    lineHeight: "2",
  },
};

export default About;