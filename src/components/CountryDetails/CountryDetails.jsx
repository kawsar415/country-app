// import CountryData from "../CountryData/CountryData";     


// const CountryDetails = (props) => {
//     const { country, handleVisitedCountry, handleVisitedFlags } = props;
//     return (
//         <div>
//             <h4>Country Details </h4>
//             <hr />

//             {/* <CountryData>
//             handleVisitedCountry = {handleVisitedCountry}
//             handleVisitedFlags = {handleVisitedFlags} 
//             country = {country}
//             </CountryData> */}

//             <CountryData {...props} />
//             <CountryData {...props} ></CountryData>
//         </div>
//     ); 
// };

// export default CountryDetails;




import CountryData from "../CountryData/CountryData";

const CountryDetails = ({ country, handleVisitedCountry, handleVisitedFlags }) => {
  return (
    <div>
      <h4>Country Details</h4>
      <hr />
      <CountryData
        country={country}
        handleVisitedCountry={handleVisitedCountry}
        handleVisitedFlags={handleVisitedFlags}
      />
    </div>
  );
};

export default CountryDetails;
