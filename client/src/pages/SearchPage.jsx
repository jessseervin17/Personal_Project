import { useState } from 'react';
// import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import PageHeading from '../components/PageHeading';
import SearchPlaceResults from '../components/SearchPlacesResults';
import SearchWeatherResults from '../components/SearchWeatherResults';
import SearchForm from '../components/SearchForm';
// import {
//   mockPlaceResults,
//   mockSavedPlaces,
//   mockWeatherResults,
// } from '../data/mockData';
import '../App.css';

const DATE_PATTERN = '\\d{4}-\\d{2}-\\d{2}';

// function WeatherResults() {
//   return (
//     <div className="table-responsive">
//       <table className="table op-table align-middle">
//         <caption className="visually-hidden">Weather forecast for Lake Tahoe, 96142</caption>
//         <thead>
//           <tr>
//             <th scope="col">Date</th>
//             <th scope="col">Conditions</th>
//             <th scope="col">High / low</th>
//             <th scope="col">Rain chance</th>
//             <th scope="col">Wind</th>
//           </tr>
//         </thead>
//         <tbody>
//           {mockWeatherResults.map((day) => (
//             <tr key={day.date}>
//               <th scope="row">{day.date}</th>
//               <td>{day.conditions}</td>
//               <td>{day.high}&deg; / {day.low}&deg;F</td>
//               <td>{day.precip}%</td>
//               <td>{day.wind} mph</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// function PlaceResults() {
//   return (
//     <ul className="op-results-list">
//       {mockPlaceResults.map((place) => (
//         <li key={place.id} className="op-result">
//           <div>
//             <h3 className="op-result__name">{place.name}</h3>
//             <p className="op-result__meta">{place.address}</p>
//             <p className="op-result__meta">
//               Rated {place.rating} out of 5 from {place.reviews.toLocaleString()} reviews
//             </p>
//             <p className="op-result__summary">{place.summary}</p>
//           </div>
//           <Button variant="outline-primary" size="sm" aria-label={`Save ${place.name}`}>
//             Save place
//           </Button>
//         </li>
//       ))}
//     </ul>
//   );
// }

export default function SearchPage() {
  // UI-only state: which search form is showing.
  const [mode, setMode] = useState('weather');
  // const [test, setTest] = useState('TEST');
  const [placeResults, setPlaceResults] = useState(null)
  const [weatherResults, setWeatherResults] = useState(null)
  console.log(document.getElementById("startDate"))
  return (
    <main className="op-page op-search">
      <PageHeading className="op-heading--banner">Search Weather and Locations</PageHeading>

      <div className="op-search__layout">
        <div className="op-search__controls">
          <div className="op-panel op-mode" role="radiogroup" aria-labelledby="mode-heading">
            <h2 id="mode-heading" className="op-panel__title">What do you want to find?</h2>
            <Form.Check
              type="radio"
              id="mode-weather"
              name="search-mode"
              label="Search Weather"
              checked={mode === 'weather'}
              onChange={() => setMode('weather')}
            />
            <Form.Check
              type="radio"
              id="mode-places"
              name="search-mode"
              label="Search Places"
              checked={mode === 'places'}
              onChange={() => setMode('places')}
            />
          </div>

          <SearchForm mode={mode} datePattern={DATE_PATTERN} />
        </div>

        <section className="op-panel op-results" aria-labelledby="results-heading" aria-live="polite">
          <h2 id="results-heading" className="op-panel__title">
            {mode === 'weather' ? 'Weather results' : 'Place results'}
          </h2>
          {mode === 'weather' ? <SearchWeatherResults /> : <SearchPlaceResults />}
        </section>
        
      </div>
    </main>
  );
}
