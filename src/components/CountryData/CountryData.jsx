

const CountryData = ({country,  handleVisitedCountry, handleVisitedFlags }) => {
    console.log("CountryData component props:", country, handleVisitedCountry, handleVisitedFlags);
    return (
        <div>
            <p><small> Country Data: {country.name.common} </small></p>
        </div>
    );
};

export default CountryData;