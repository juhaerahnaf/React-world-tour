import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'

const Countries = ({countriesPromise}) => {
    const [visitedContries, setVisitedContries] = useState([])
    const [visitedFlags, setvisitedFlags] = useState([])

    const handleVisitedContries = (country) => {
        // console.log('clicked', country);
        const newVisitedCountry = [...visitedContries,country];
        setVisitedContries(newVisitedCountry);
    }

    const handleClickedFlags = (country) =>{
        console.log('wanna visit these countries : ',country);
    }



    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;
    // console.log(countries);

    return (
        <div >
            <h1>All the countries : {countries.length}</h1>
            <h4>Total visited Countries : {visitedContries.length}</h4>
            <ol>
                {
                    visitedContries.map(country => 
                    <li key = {country.cca3.cca3}>{country.name.common}</li>
                )
                }
            </ol>
            <div id='countries'>
                {
                countries.map(country => <Country 
                    country ={country} 
                    key = {country.cca3.cca3} 
                    handleVisitedContries = {handleVisitedContries}
                    handleClickedFlags = {handleClickedFlags}
                ></Country>)
            }
            </div>
        </div>
    );
};

export default Countries;