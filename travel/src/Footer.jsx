import "./footer.css";
import location from "./assets/pin.png";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <div className="footer">
      <div className="footer1">
        <img
          style={{ float: "left" }}
          id="locationFooter"
          src={location}
          alt=""
        />
        <h1 className="touristFooter">Tourist</h1>
        <h4 className="h4-footer">Call Us</h4>
        <p className="tele-footer">+216 06114815</p>
        <h4 className="h4-footer">Mail Us</h4>
        <p className="email-footer">hamzambarki023@gmail.com</p>
        <h4 className="h4-footer">Follow Us</h4>
        <div className="social-icons">
          <i className="bx bxl-facebook"></i>
          <i className="bx bxl-linkedin"></i>
          <i className="bx bxl-instagram"></i>
          <i className="bx bxl-youtube"></i>
        </div>
      </div>

      <div className="footer2">
        <h2>Useful Links</h2>
        <a href="#">Home</a>
        <br />
        <a href="#">About</a>
        <br />
        <a href="#">Services</a>
        <br />
        <a href="#">Packages</a>
        <br />
        <Link to="/Cantact">
          <button>Cantact Us</button>
        </Link>
      </div>

      <div className="footer3">
        <h2 className="footerInformation">Information</h2>
        <h5 className="h5-footerAddress">Address :</h5>
        <p className="footer3-adress">Rahma , Casablanca , Morocco</p>
        <p>Welcome Forever</p>
      </div>
    </div>
  );
}

export default Footer;
