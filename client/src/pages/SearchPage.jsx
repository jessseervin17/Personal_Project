import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import PageHeading from '../components/PageHeading';
// import {
//   mockPlaceResults,
//   mockSavedPlaces,
//   mockWeatherResults,
// } from '../data/mockData';
import '../App.css';

const DATE_PATTERN = '\\d{4}-\\d{2}-\\d{2}';

function WeatherResults() {
  return (
    <div className="table-responsive">
      <table className="table op-table align-middle">
        <caption className="visually-hidden">Weather forecast for Lake Tahoe, 96142</caption>
        <thead>
          <tr>
            <th scope="col">Date</th>
            <th scope="col">Conditions</th>
            <th scope="col">High / low</th>
            <th scope="col">Rain chance</th>
            <th scope="col">Wind</th>
          </tr>
        </thead>
        <tbody>
          {mockWeatherResults.map((day) => (
            <tr key={day.date}>
              <th scope="row">{day.date}</th>
              <td>{day.conditions}</td>
              <td>{day.high}&deg; / {day.low}&deg;F</td>
              <td>{day.precip}%</td>
              <td>{day.wind} mph</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PlaceResults() {
  return (
    <ul className="op-results-list">
      {mockPlaceResults.map((place) => (
        <li key={place.id} className="op-result">
          <div>
            <h3 className="op-result__name">{place.name}</h3>
            <p className="op-result__meta">{place.address}</p>
            <p className="op-result__meta">
              Rated {place.rating} out of 5 from {place.reviews.toLocaleString()} reviews
            </p>
            <p className="op-result__summary">{place.summary}</p>
          </div>
          <Button variant="outline-primary" size="sm" aria-label={`Save ${place.name}`}>
            Save place
          </Button>
        </li>
      ))}
    </ul>
  );
}

export default function SearchPage() {
  // UI-only state: which search form is showing.
  const [mode, setMode] = useState('weather');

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

          <Form className="op-panel" onSubmit={(e) => e.preventDefault()} aria-label="Search options">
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
                  <p className="op-callout" id="date-format">
                    Dates must be in the format: <span className="text-nowrap">YYYY-MM-DD</span><br />
                    Ex: 2020-12-03
                  </p>
                  <Form.Group className="mb-3" controlId="startDate">
                    <Form.Label>Start date (required)</Form.Label>
                    <Form.Control
                      type="text"
                      inputMode="numeric"
                      placeholder="2020-12-03"
                      pattern={DATE_PATTERN}
                      aria-describedby="date-format"
                      required
                    />
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="endDate">
                    <Form.Label>End date (optional)</Form.Label>
                    <Form.Control
                      type="text"
                      inputMode="numeric"
                      placeholder="2020-12-05"
                      pattern={DATE_PATTERN}
                      aria-describedby="date-format"
                    />
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="postalCode">
                    <Form.Label>Place postal code</Form.Label>
                    <Form.Control type="text" inputMode="numeric" placeholder="96142" required />
                  </Form.Group>
                </>
              ) : (
                <Form.Group className="mb-3" controlId="placeQuery">
                  <Form.Label>Describe the place and the activity</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    placeholder="Park with good fishing spots near 'Your city', 'State', 'Country'"
                    aria-describedby="place-help"
                  />
                  <Form.Text id="place-help" className="text-muted">
                    Enter a brief description of the place you want to go, and the activity you want
                    to do there.
                  </Form.Text>
                </Form.Group>
              )}
            </section>

            <Button type="submit" variant="primary" className="w-100">
              Search
            </Button>
          </Form>
        </div>

        <section className="op-panel op-results" aria-labelledby="results-heading" aria-live="polite">
          <h2 id="results-heading" className="op-panel__title">
            {mode === 'weather' ? 'Weather results' : 'Place results'}
          </h2>
          {mode === 'weather' ? <WeatherResults /> : <PlaceResults />}
        </section>
      </div>
    </main>
  );
}
