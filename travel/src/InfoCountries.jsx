  import "./infoCountries.css";
  
  function InfoCountries({ contry }) {
    console.log(contry);

    // if (!contry || contry.length === 0) {
    //   return <p>No data available. Please search for a country.</p>;
    // }

    
    return (
      <div style={{ backgroundColor: "rgb(29, 39, 18)"}} className="container">
        {contry.map((element, index) => (
          <div className="InfoAboutCountrie" key={index}>
            <img src={element.image_link} alt="" />
            <p>
              <span>Name : </span>
              <mark>{element.name}</mark>
            </p>
            <p>
              <span>Continent : </span>
              {element.continent}
            </p>
            <p>
              <span>Capital : </span>
              {element.capital}
            </p>
            <p>
              <span>Description : </span>
              {element.description}
            </p>
            <p>
              <span>Language : </span>
              {element.language}
            </p>
            <p>
              <span>Population : </span>
              {element.population}
            </p>
            <p>
              <span>Timezone : </span>
              {element.timezone}
            </p>
            <p>
              <span>Currency : </span>
              {element.currency}
            </p>
            <p>
              <span>Famous places : </span>
              {element.famous_places.join(", ")}
            </p>
            <p>
              <span>Climate : </span>
              {element.climate}
            </p>
            <p>
              <span>Best time to visit : </span>
              {element.best_time_to_visit}
            </p>
            <p>
              <span>Transportation : </span>
              {element.transportation.join(", ")}
            </p>
            <p>
              <span>Is visa required ? : </span>
              {element.visa_required}
            </p>
            <p>
              <span>Safety tips : </span>
              {element.safety_tips}
            </p>
          </div>
        ))}
      </div>
    );
  }

  export default InfoCountries;
