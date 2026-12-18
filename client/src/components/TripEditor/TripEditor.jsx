import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { Link, useNavigate } from 'react-router';
// import ActivityList from '../ActivityList';
import PageHeading from '../PageHeading';
import '../../App.css';
// import { addTransitionType } from 'react';
import { toast } from 'react-toastify';
import { createTrip } from '../../utilities';

const DATE_PATTERN = '\\d{4}-\\d{2}-\\d{2}';

// One layout for the Create Trip and Update Trip wireframes. Presentation only.
export default function TripEditor({ trip, create, addTrip }) {
  const isCreate = create;
  const tripId = isCreate ? 'new' : trip.id;
  const navigate = useNavigate()

  const handleSubmit = async(event) => {
    event.preventDefault();
    // console.log(event);
    const name = event.target[1].value;
    const location = event.target[4].value;
    const start_date = event.target[2].value;
    const end_date = event.target[3].value;
    const description = event.target[5].value;
    await createTrip({ "name": name, "location": location, "start_date": start_date, "end_date": end_date, "description": description})
      .then((newTrip)=>{
        // console.log("HERE!")
        if(newTrip){
          addTrip(newTrip);
          navigate("/home");
        }
        else{
          toast("Failed to add trip, ensure trip dates follow the format YYYY-MM-DD exactly.")
        }
      })
  }

  return (
    <main className="op-page op-trip">
      <Form onSubmit={(event)=>handleSubmit(event)} aria-label={isCreate ? 'Create trip' : 'Update trip'}>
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
                    defaultValue={isCreate ? '' : trip.start_date}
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
                    defaultValue={isCreate ? '' : trip.end_date}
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
              {/* <ActivityList
                activities={"activities"}
                tripId={tripId}
                emptyText="No activities yet. Add some to plan your days."
              /> */}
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
