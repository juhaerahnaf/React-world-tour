import React, { useState } from 'react';
import './Country.css';
const Country = ({country, handleVisitedContries, handleClickedFlags}) => {
    // console.log(handleVisitedContries);
    // console.log(country.name.common);
    const [visited, setVisited] = useState(false)
    const visitHandler = () =>{
        // setVisited (true);
        // console.log('clicked'); 
        // system number 1
        // if(visited){
        //     setVisited(false);
        // }
        // else{
        //     setVisited(true)
        // }

        // system number 2
        // setVisited(visited ? false : true)
        
        // system number 3
        setVisited(!visited);
        handleVisitedContries(country);
    }
    return (
        <div className = {`country ${visited ? 'country-visited' : 'country'}`}>
            <h2>Name : {country.name.common}</h2>
            <img src={country?.flags?.flags?.png} alt={country.flags.flags.alt} />
            <h3>Population : {country.population.population} </h3>
            <h3>{country.area.area > 1000000 ? "mela lok bara 😑" : "lok nai bara 😃"}</h3>
            <h4>{country.area.area > 100000 ? "Huge country" : "Tiny country"}</h4>
            <button onClick={visitHandler}>
                {
                    visited ? 'visited' : 'not visited'
                }
            </button>
            <button onClick={() =>{handleClickedFlags(country.name.official)}}>Wanna visit this country</button>
        </div>
    );
};

export default Country;