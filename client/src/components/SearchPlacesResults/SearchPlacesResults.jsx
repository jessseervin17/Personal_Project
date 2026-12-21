import Button from 'react-bootstrap/Button';
import {
  mockPlaceResults,
} from '../../data/mockData';

export default function SearchPlaceResults() {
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