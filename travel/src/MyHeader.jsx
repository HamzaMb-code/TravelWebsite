import location from "./assets/pin.png";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";


function MyHeader({ checkName }) {
  const [searchInput, setSearchInput] = useState("");

  const Input = useRef("");
  const navbar = useRef("");
  const a = useRef("");
  const hr = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 80) {
        navbar.current.style.backgroundColor = "rgb(0, 0, 0)";
        navbar.current.style.padding = "10px";
        // hr.style.borderColor = 'black'
      } else {
        navbar.current.style.backgroundColor = "";
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollArrow = useRef(null);

  useEffect(() => {
    function handleScrollArrow() {
      if (scrollY > 0) {
        scrollArrow.current.style.display = "block";
      } else {
        scrollArrow.current.style.display = "none";
      }
    }

    window.addEventListener("scroll", handleScrollArrow);
    return () => {
      window.removeEventListener("scroll", handleScrollArrow);
    };
  });

  // const scrollToAboutUs = (id) => {
  //   const comp = document.getElementById(id);
  //   if(comp) {
  //     comp.scrollIntoView({behavior:"smooth"});
  //   }
  // };

  return (
    <>
      <div>
        <div className="firstHeader">
          <i style={{ marginLeft: "30px" }} className="bx bx-location-plus"></i>
          <p>Rahma,Casablanca,Morocco</p>
          <i className="bx bxs-phone"></i>
          <p>+216 606114815</p>
          <i className="bx bx-envelope"></i>
          <p>hamzambarki023@gmail.com</p>

          <div className="icons">
            <i className="bx bx-location-plus"></i>
            <i className="bx bxl-facebook"></i>
            <i className="bx bxl-linkedin"></i>
            <i className="bx bxl-instagram"></i>
            <i className="bx bxl-youtube"></i>
          </div>
        </div>

        <div className="secondHeader">
          <div className="background">
            <div className="headerFixed" ref={navbar}>
              <img width={"40px"} id="imageIcon" src={location} alt="" />
              <h1 className="tourist">Tourist</h1>

              <nav
                //   style={{ marginLeft: "700px" }}
                className="navbar navbar-expand-lg"
              >
                <div className="container-fluid">
                  {/* <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent"
                    aria-controls="navbarSupportedContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                  >
                    <span className="navbar-toggler-icon"></span>
                  </button> */}
                  <div
                    className="collapse navbar-collapse"
                    id="navbarSupportedContent"
                  >
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                      <li className="nav-item">
                        <a
                          ref={a}
                          id="nav"
                          className="nav-link active"
                          aria-current="page"
                          href="#"
                        >
                          Home
                        </a>
                      </li>
                      <li className="nav-item">
                        <a
                          ref={a}
                          id="nav"
                          className="nav-link"
                          href="#"
                        >
                          About
                        </a>
                      </li>
                      <li className="nav-item">
                        <a ref={a} id="nav" className="nav-link" href="#">
                          Services
                        </a>
                      </li>
                      <li className="nav-item">
                        <a ref={a} id="nav" className="nav-link" href="#">
                          Packages
                        </a>
                      </li>

                      <li ref={a} className="nav-item">
                        <Link to="/Cantact" style={{ textDecoration: "none" }}>
                          <a id="nav" className="nav-link" href="#">
                            Contact Us
                          </a>
                        </Link>
                      </li>
                      <Link to="/Login">
                        <button
                          type="button"
                          style={{
                            color: "white",
                            background: "#369e39",
                            borderRadius: "50px",
                            marginLeft: "15px",
                          }}
                          className="btn "
                        >
                          Login in
                        </button>
                      </Link>
                    </ul>
                  </div>
                </div>
              </nav>
            </div>
            <hr ref={hr} style={{ borderColor: "white" }} />
            <h1 className="enjoy">Enjoy Your Vocation With Us</h1>
            <h5 className="relax">
              Relax, Explore, and Create Unforgettable Memories with Us!
            </h5>
            <input
              className="inpSearch"
              type="text"
              placeholder=" Search your destination"
              value={searchInput}
              onChange={(event) => {
                setSearchInput(event.target.value);
              }}
              ref={Input}
            />
            <Link to="/InfoCountries">
              <button
                className="search"
                onClick={() => {
                  checkName(Input.current.value);
                }}
              >
                Search
              </button>
            </Link>
          </div>
        </div>
        <button
          className="scrollArrow"
          ref={scrollArrow}
          onClick={() => {
            scroll({
              top: 0,
              left: 0,
              behavior: "smooth",
            });
          }}
        >
          ^
        </button>
      </div>
    </>
  );
}

export default MyHeader;
