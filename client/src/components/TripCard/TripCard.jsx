import Button from 'react-bootstrap/Button';
import { Link } from 'react-router';
// import { formatTripDate } from '../../data/mockData';
import '../../App.css';

export default function TripCard({ trip }) {
  return (
    <article className="op-trip-card" aria-label={trip.name}>
      <p className="op-trip-card__date">
        <time dateTime={trip.start_date}>{Boolean(trip.end_date) ? trip.start_date+ " to " + trip.end_date : trip.start_date}</time>
          {/* {formatTripDate(trip.start_date, trip.end_date)} */}
      </p>
      <div className="op-trip-card__body">
        <h3 className="op-trip-card__name">{trip.name}</h3>
        <p className="op-trip-card__location">
          <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" focusable="false">
            <path
              fill="currentColor"
              d="M8 0a5.5 5.5 0 0 0-5.5 5.5C2.5 9.6 8 16 8 16s5.5-6.4 5.5-10.5A5.5 5.5 0 0 0 8 0Zm0 7.5a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z"
            />
          </svg>
          <span>{trip.location}</span>
        </p>
        <Button as={Link} to={`/trips/${trip.id}`} variant="outline-primary" className="mt-auto">
          View trip
        </Button>
      </div>
    </article>
  );
}
