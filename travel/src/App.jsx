import MyHeader from "./MyHeader";
import AboutUs from "./AboutUs";
import Services from "./Services";
import { useEffect, useState } from "react";
import axios from "axios";
import { Route, Routes } from "react-router-dom";
import InfoCountries from "./InfoCountries";
import "./App.css";
import Login from "./Login";
import CantactUs from "./Cantact";
import Packages from "./Packages";
import Footer from "./Footer";




function App() {
  const [data, setData] = useState([]);

  const [countries, setCountries] = useState("");

  useEffect(() => {
    axios.get("dataCountries.json").then((response) => {
      // console.log(response.data);
      setData(response.data.countries);
    });
  });


  function filtrageCountries(NameCountrie) {
    if (NameCountrie === "") {
      return;
    } else {
      const memeNom = data.filter((d) => d.name === NameCountrie);
      setCountries(memeNom);
    }
  }



  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <MyHeader checkName={filtrageCountries} />
              <div id="about" className="about">
                <AboutUs />
              </div>
              <div style={{ marginBottom: "100px" }}>
                <Services />
              </div>
              <Packages />
              <div>
                <Footer />
              </div>
            </>
          }
        ></Route>
        <Route
          path="/InfoCountries"
          element={
            <div
              style={{
                backgroundColor: "rgb(29, 39, 18)",
                height: "300vh",
                paddingTop: "60px",
              }}
            >
              <InfoCountries data={data} contry={countries} />
            </div>
          }
        ></Route>
        <Route path="/Login" element={<Login />}></Route>
        <Route path="/Cantact" element={<CantactUs />}></Route>
      </Routes>
    </>
  );
}

export default App;
