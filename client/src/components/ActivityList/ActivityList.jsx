import Button from 'react-bootstrap/Button';
import { Link } from 'react-router';
import '../../App.css';

// Presentation only: Edit links to the activity page, Cancel does nothing yet.
export default function ActivityList({ activities, tripId, emptyText }) {
  if (activities.length === 0) {
    return <p className="op-empty">{emptyText}</p>;
  }
  return (
    <ul className="op-activity-list">
      {activities.map((activity) => (
        <li key={activity.id} className="op-activity-list__item">
          <span className="op-activity-list__name">{activity.name}</span>
          <span className="op-activity-list__actions">
            <Button
              as={Link}
              to={`/trips/${tripId}/activities/${activity.id}`}
              size="sm"
              variant="outline-primary"
              aria-label={`Edit ${activity.name}`}
            >
              Edit
            </Button>
            <Button size="sm" variant="outline-danger" aria-label={`Cancel ${activity.name}`}>
              Cancel
            </Button>
          </span>
        </li>
      ))}
    </ul>
  );
}
