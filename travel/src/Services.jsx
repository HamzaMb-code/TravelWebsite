import "./services.css";
import world from "./assets/monde.png";
import hotel from "./assets/hotel.png";
import guider from "./assets/la-personne.png";
import parametre from "./assets/parametres.png";

function Services() {
  return (
    <>
      <div className="services">
        <h1 className="ourServices">Our Services</h1>

        <div className="allServisesCard">
          <div className="servisesCard">
            <img width={"35px"} src={world} alt="" />
            <h3>WorldWide Tours</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. A,
              quisquam.
            </p>
          </div>

          <div className="servisesCard">
            <img width={"35px"} src={hotel} alt="" />
            <h3>Hotel Reservation</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. A,
              quisquam.
            </p>
          </div>

          <div className="servisesCard">
            <img width={"35px"} src={guider} alt="" />
            <h3>Travel Guides</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. A,
              quisquam.
            </p>
          </div>

          <div className="servisesCard">
            <img width={"35px"} src={parametre} alt="" />
            <h3>Event Management</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. A,
              quisquam.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Services;
