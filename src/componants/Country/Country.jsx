import React, { useState } from 'react';
import './Country.css'

const Country = ({country , handleVisitCountries}) => {

    const [visit , setVisit] = useState(false);

    const handleVisit = () => {
        setVisit(!visit)

        handleVisitCountries(country)
    }
    return (
        <div className={`country ${visit && 'country-visited'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt}  />
            <h3>Name: {country.name.common}</h3>
            <p>Population: {country.population.population}</p>
            <p>Area: {country.area.area} {country.area.area > 30000 ? "Big Country" : "Small Country"}</p>
            <button onClick={handleVisit}>
                {
                    visit ? 'Visited' : 'Not Visited'
                }
            </button>
        </div>
    );
};

export default Country;