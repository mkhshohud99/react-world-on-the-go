import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'

const Countries = ({countriesPromise}) => {

    const [visitedContries, setVisitedCountries] = useState([])

    const handleVisitCountries = (country) =>{
       const newVisitedCountries = [...visitedContries, country];
            setVisitedCountries(newVisitedCountries);
    }

    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;

    return (
        <div >
            <h1>Total countries In the World: {countries.length}</h1>
            <h4>Total Visited Countries: {visitedContries.length}</h4>
            <ol>
                {
                    visitedContries.map(country => <li key={country.cca3.cca3}>{country.name.common}</li>)
                }
            </ol>
           <div className='countries'>
             {
                countries.map(country => <Country key={country.cca3.cca3} country={country} handleVisitCountries={handleVisitCountries}></Country>)
            }
           </div>
        </div>
    );
};

export default Countries;