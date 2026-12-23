// import React from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { SearchWeather } from './SearchWeather';
import { SearchPlaces } from './SearchPlaces';
import {
  mockSavedPlaces
} from '../../data/mockData';
// import SearchWeatherResults from '../SearchWeatherResults';
// import SearchPlaceResults from '../SearchPlacesResults';

export default function SearchForm({ mode, DATE_PATTERN }) {
  // console.log("FORM", test)

  // const handleSubmit = (e) => {

  // }

  return (
    <>
        <Form className="op-panel" onSubmit={(e)=>handleSubmit(e)} aria-label="Search options">
            <section aria-labelledby="saved-places-heading" className="op-saved">
              <h2 id="saved-places-heading" className="op-panel__title">Saved places</h2>
              <ul className="op-saved__list">
                {mockSavedPlaces.map((place) => (
                  <li key={place.id}>
                    <span className="op-saved__name">{place.name}</span>
                    <span className="op-saved__code">{place.postalCode}</span>
                  </li>
                ))}
              </ul>
              <p className="op-hint">Use a saved postal code in a weather search.</p>
            </section>

            <section aria-labelledby="options-heading" className="op-options">
              <h2 id="options-heading" className="op-panel__title">Search options</h2>

              {mode === 'weather' ? (
                <>
                  <SearchWeather datePattern={DATE_PATTERN}/>
                </>
              ) : (
                <SearchPlaces />
              )}
            </section>

            <Button type="submit" variant="primary" className="w-100">
              Search
            </Button>
          </Form>
    </>
  )
}
