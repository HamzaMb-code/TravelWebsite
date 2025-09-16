import about from "./assets/img/imgAboutUs.jpg";
import "./about.css";
import { Link } from "react-router-dom";
import { useEffect, useState, useRef } from "react";

function AboutUs() {
  const aboutRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const aboutR = aboutRef.current;

    if (aboutR) {
      observer.observe(aboutR);
    }

    return () => {
      if (aboutR) {
        observer.unobserve(aboutR);
      }
    };
  }, [isVisible]);

  return (
    <div
      id="about"
      ref={aboutRef}
      className={`about-section ${isVisible ? "show" : ""}`}
    >
      <p className="p">ABOUT US</p>
      <div>
        <img className="aboutImg" src={about} alt="" />
        <div className="aboutSide">
          <h3 className="welcome">
            Welcome to <mark>Tourist</mark>
          </h3>
          <p className="description">
            Welcome to <mark>{"Tourist"}</mark>, your trusted partner for
            unforgettable travel experiences! Based in Casablanca, Morocco, we
            specialize in offering personalized travel packages that cater to
            your unique needs. For over 10 years, we have been working
            tirelessly to improve ourselves and provide you with the best
            services and the latest offers in the travel industry. Whether{" "}
            {"you're"} seeking adventure, relaxation, or cultural exploration,
            our dedicated team ensures a smooth journey from start to finish. At{" "}
            {"Tourist"}, we believe that travel enriches the soul, and our
            mission is to make every vacation memorable, stress-free, and
            tailored just for you. {"Let's"} explore the world together!
          </p>
          <Link to="/AboutUs">
            <button className="read-more">Read more</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
