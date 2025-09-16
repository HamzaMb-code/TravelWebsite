import canada from "./assets/img/canadaPackages.jpg";
import switzerland from "./assets/img/switzerlandPackages.jpg";
import thailand from "./assets/img/thailandPackages.jpg";
import location from "./assets/pin.png";
import calendria from "./assets/calendrier.png";
import person from "./assets/la-personne.png";
import etoiles from "./assets/etoiles.png";
import "./packages.css";

function Packages() {
  return (
    <div className="packages">
      <h1>Awesome Packages</h1>
      <div className="packages-card">
        <img width="200px" src={canada} alt="" />
        <div className="packagesInfo">
          <img width="30px" src={location} alt="" />
          <small>Canada</small>
          <img width="30px" src={calendria} alt="" />
          <small>3 days</small>
          <img width="30px" src={person} alt="" />
          <small>2 Person</small>
        </div>
        <h4 className="h4-Package">12000 Dh</h4>
        <img width="35px" src={etoiles} alt="" />
        <p className="packageDescription">
          Discover the majestic Canadian Rockies with our exclusive winter
          package. Experience breathtaking views of snow-capped mountains,
          pristine lakes, and abundant wildlife. Perfect for adventure seekers
          and nature lovers seeking an unforgettable wilderness escape.
        </p>
        <button className="btnPackage1">Read More</button>
        <button className="btnPackage2">Book Now</button>
      </div>

      <div className="packages-card">
        <img width="200px" src={switzerland} alt="" />
        <div className="packagesInfo">
          <img width="30px" src={location} alt="" />
          <small>Switzerland</small>
          <img width="30px" src={calendria} alt="" />
          <small>3 days</small>
          <img width="30px" src={person} alt="" />
          <small>2 Person</small>
        </div>
        <h4 className="h4-Package">8000 Dh</h4>
        <img width="35px" src={etoiles} alt="" />
        <p className="packageDescription">
          Immerse yourself in the Alpine paradise of Switzerland. From charming
          mountain villages to scenic train rides through dramatic valleys, this
          package offers the perfect blend of adventure and luxury. Includes
          guided tours and authentic Swiss experiences.
        </p>
        <button className="btnPackage1">Read More</button>
        <button className="btnPackage2">Book Now</button>
      </div>

      <div className="packages-card">
        <img width="200px" src={thailand} alt="" />
        <div className="packagesInfo">
          <img width="30px" src={location} alt="" />
          <small>Thailand</small>
          <img width="30px" src={calendria} alt="" />
          <small>3 days</small>
          <img width="30px" src={person} alt="" />
          <small>2 Person</small>
        </div>
        <h4 className="h4-Package">15000 Dh</h4>
        <img width="35px" src={etoiles} alt="" />
        <p className="packageDescription">
          Experience {"Thailand's"} tropical p aradise with this carefully
          curated package. Explore pristine beaches, ancient temples, and
          vibrant markets while enjoying authentic Thai cuisine. Ideal for those
          seeking a perfect mix of culture, relaxation, and adventure.
        </p>
        <button className="btnPackage1">Read More</button>
        <button className="btnPackage2">Book Now</button>
      </div>
    </div>
  );
}

export default Packages;
