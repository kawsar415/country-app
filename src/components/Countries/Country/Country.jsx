import React, { useState } from "react";
import "./Country.css";
import CountryDetails from "../../CountryDetails/CountryDetails";

const Country = ({ country, handleVisitedCountry, handleVisitedFlags }) => {
  const { name, flags, population, area, region, capital, cca3 } = country || {};

  const [visited, setVisited] = useState(false);

  const handleVisited = () => {
    setVisited(!visited);
  }

  // const passwithParams = () => handleVisitedCountry(country);
  

  console.log(handleVisitedCountry);

  return (
    <div className={`country ${ visited && "visited" }`}>
      <h3>Name: {name?.common || "No name"}</h3>
      <img
        src={flags?.png || "https://via.placeholder.com/80"}
        alt={name?.common || "No flag"}
      />
      <p>Population: {population}</p>
      <p>Area: {area} </p>
      <p>Region: {region}</p>
      <p>Capital: {capital}</p>
      <p><small>Code: {cca3}</small></p>
      <button onClick= { () => handleVisitedCountry(country)}> Mark Visited </button>
      <br />
      <button onClick={() => handleVisitedFlags(country.flags.png)} > Add Flag </button>
      <br />
      <button onClick={handleVisited} > {visited ? 'Visited' : 'Going' }</button>
      {visited ? ' yes' : ' not yet'}
      <hr />

      <CountryDetails
        country = {country}
        handleVisitedCountry = {handleVisitedCountry}
        handleVisitedFlags = {handleVisitedFlags} 
         ></CountryDetails>


    </div>
  );
};

export default Country;
