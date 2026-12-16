import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { Link } from 'react-router';
import ActivityList from '../ActivityList';
import PageHeading from '../PageHeading';
import '../../App.css';

const DATE_PATTERN = '\\d{4}-\\d{2}-\\d{2}';

// One layout for the Create Trip and Update Trip wireframes. Presentation only.
export default function TripEditor({ trip, mode }) {
  const isCreate = mode === 'create';
  const tripId = isCreate ? 'new' : trip.id;

  return (
    <main className="op-page op-trip">
      <Form onSubmit={(e) => e.preventDefault()} aria-label={isCreate ? 'Create trip' : 'Update trip'}>
        <div className="op-trip__options">
          {isCreate ? (
            <Button type="submit" variant="primary">Create Trip</Button>
          ) : (
            <>
              <h2 className="op-trip__options-title">Options</h2>
              <Button type="submit" variant="primary">Update Trip</Button>
              <Button type="button" variant="outline-danger">Cancel Trip</Button>
              <Form.Check
                type="checkbox"
                id="trip-complete"
                label="Mark trip complete"
                className="op-trip__complete"
              />
            </>
          )}
        </div>

        <PageHeading className="op-heading--banner">
          {isCreate ? 'Create your next adventure...' : `${trip.name} to ${trip.location}`}
        </PageHeading>

        <div className="op-trip__layout">
          <div className="op-trip__side">
            <section className="op-panel" aria-labelledby="trip-info-heading">
              <h2 id="trip-info-heading" className="op-panel__title">Trip info</h2>
              <Form.Group className="mb-3" controlId="tripName">
                <Form.Label>Trip name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter trip name"
                  defaultValue={isCreate ? '' : trip.name}
                />
              </Form.Group>
              <div className="op-trip__dates">
                <Form.Group className="mb-3" controlId="tripStart">
                  <Form.Label>Start date</Form.Label>
                  <Form.Control
                    type="text"
                    inputMode="numeric"
                    placeholder="2027-06-12"
                    pattern={DATE_PATTERN}
                    aria-describedby="trip-date-help"
                    defaultValue={isCreate ? '' : trip.startDate}
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="tripEnd">
                  <Form.Label>End date (optional)</Form.Label>
                  <Form.Control
                    type="text"
                    inputMode="numeric"
                    placeholder="2027-06-14"
                    pattern={DATE_PATTERN}
                    aria-describedby="trip-date-help"
                    defaultValue={isCreate ? '' : trip.endDate}
                  />
                </Form.Group>
              </div>
              <Form.Text id="trip-date-help" className="text-muted d-block mb-3">
                Dates use YYYY-MM-DD, like 2027-06-12. Leave the end date empty for a one day trip.
              </Form.Text>
              <Form.Group controlId="tripLocation">
                <Form.Label>Trip location</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter trip location"
                  defaultValue={isCreate ? '' : trip.location}
                />
              </Form.Group>
            </section>

            <section className="op-panel" aria-labelledby="trip-activities-heading">
              <h2 id="trip-activities-heading" className="op-panel__title">Trip activities</h2>
              <ActivityList
                activities={trip.activities}
                tripId={tripId}
                emptyText="No activities yet. Add some to plan your days."
              />
            </section>

            <Button
              as={Link}
              to={`/trips/${tripId}/activities/new`}
              variant="outline-primary"
              className="op-trip__add"
            >
              {isCreate ? 'Add Activities' : 'Add and view Activities'}
            </Button>
          </div>

          <Form.Group className="op-panel op-trip__description" controlId="tripDescription">
            <Form.Label className="op-panel__title">Trip description</Form.Label>
            <Form.Control
              as="textarea"
              placeholder="Enter a trip description"
              defaultValue={isCreate ? '' : trip.description}
            />
          </Form.Group>
        </div>
      </Form>
    </main>
  );
}
