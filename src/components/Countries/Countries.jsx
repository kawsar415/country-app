






import { useEffect, useState } from "react";
import Country from "./Country/Country";
import "./Countries.css";


const Countries = () => {
  const [countries, setCountries] = useState([]);
  const [visitedCountries, setVisitedCountries] = useState([]); // new state for visited countries  
  const [visitedflags, setVisitedflags] = useState([]); // new state for visited countries  


  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,flags,population,area,region,capital,cca3") 
      .then((res) => res.json())
      .then((data) => {
        setCountries(data); // data is already an array
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);


const handleVisitedCountry = (country) => {
  console.log ("Country marked as visited");
  console.log(country);
  const newVisitedCountries = [...visitedCountries, country];
  setVisitedCountries(newVisitedCountries);
}

const handleVisitedFlags = flag => {
  // console.log ("Flag marked as visited");
  // console.log(flag);
  const newVisitedFlags = [...visitedflags, flag];
  setVisitedflags(newVisitedFlags);
}


  return (
    <div >
      <h2>Countries: {countries.length}</h2>
      <div>
        <h5> visited countries: {visitedCountries.length}</h5>
        <ul>
          {visitedCountries.map((country, index) => (
            <li key={index}>{country.name.common}</li>
          ))}
        </ul>
      </div>
      <div className="flag-container">
        {visitedflags.map((flag, idx) => <img key = {idx} src = {flag} alt="Visited flag" /> 
        )}

      </div>


      <div className ="country-container">
        {countries.map((country, index) => (
        <Country key={index} 
        handleVisitedCountry={handleVisitedCountry}
        handleVisitedFlags={handleVisitedFlags}
        country={country} />
        ))}
      </div>
    </div>
  );
};

export default Countries;
