import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { Link, useNavigate } from 'react-router';
// import ActivityList from '../ActivityList';
import PageHeading from '../PageHeading';
import '../../App.css';
// import { addTransitionType } from 'react';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { createTrip, updateTrip, removeATrip } from '../../utilities';

const DATE_PATTERN = '\\d{4}-\\d{2}-\\d{2}';

// One layout for the Create Trip and Update Trip wireframes. Presentation only.
export default function TripEditor({ trip, create, addTrip, updatingTrip, removeTrip }) {
  // console.log(trip.name)
  const isCreate = create;
  const tripId = isCreate ? 'new' : trip.id;
  const [nameEdit, setNameEdit] = useState(isCreate ? '' : trip.name)
  const [sDateEdit, setSDateEdit] = useState(isCreate ? '' : trip.start_date)
  const [eDateEdit, setEDateEdit] = useState(isCreate ? '' : trip.end_date)
  const [locationEdit, setLocationEdit] = useState(isCreate ? '' : trip.location)
  const [descEdit, setDescEdit] = useState(isCreate ? '' : trip.description)
  const navigate = useNavigate()

  const handleSubmit = async(event) => {
    event.preventDefault();
    // console.log(event);
    const name = document.getElementById("nameField");
    console.log("NAMEFIELD", name.value);
    const location = document.getElementById("locationField");
    const start_date = document.getElementById("startDateField");
    const end_date = document.getElementById("endDateField");
    const description = document.getElementById("descriptionField");
    const formData = {
      "id": tripId,
      "name": name.value,
      "location": location.value,
      "start_date": start_date.value,
      "end_date": end_date.value,
      "description": description.value
    }
    if (create){
      await createTrip(formData)
        .then((newTrip)=>{
          // console.log("HERE!")
          if(newTrip){
            addTrip(newTrip);
            navigate("/home");
            toast("Trip successfully created, view it below!")
          }
          else{
            toast("Failed to add trip, ensure trip dates follow the format YYYY-MM-DD exactly.")
          }
        })
    }
    else{
      console.log("UPDATING", formData)
      await updateTrip(formData)
        .then((updatedTrip)=>{
          if (updatedTrip){
            console.log("UPDATE SUCCESSFUL!", updatedTrip)
            updatingTrip(updatedTrip);
            navigate("/home");
            toast("Successfully updated trip, view it below!")
          }
          else{
            console.log("UPDATE FAILED!", updatedTrip)
            toast("Something went wrong, ensure you're dates match the format YYYY-MM-DD exactly!")
          }
        })
    }
  }

  const handleDelete = async (e) => {
    e.preventDefault();
    await removeATrip(tripId)
      .then((response)=>{
        if (response){
          console.log("GOT 204, TRIP DELETED")
          removeTrip(tripId);
          navigate("/home");
          toast("Trip successfully deleted!");
        }
        else{
          toast("Failed to delete trip!");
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
              <Button type="button" onClick={(e)=>handleDelete(e)} variant="outline-danger">Cancel Trip</Button>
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
                <Form.Label for="nameField">Trip name</Form.Label>
                <Form.Control
                  type="text"
                  id="nameField"
                  placeholder="Enter trip name"
                  value={nameEdit}
                  onChange={(event)=>setNameEdit(event.target.value)}
                />
              </Form.Group>
              <div className="op-trip__dates">
                <Form.Group className="mb-3" controlId="tripStart">
                  <Form.Label for="startDateField">Start date</Form.Label>
                  <Form.Control
                    type="text"
                    id="startDateField"
                    inputMode="numeric"
                    placeholder="2027-06-12"
                    pattern={DATE_PATTERN}
                    aria-describedby="trip-date-help"
                    value={sDateEdit}
                    onChange={(event)=>setSDateEdit(event.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="tripEnd">
                  <Form.Label for="endDateField">End date (optional)</Form.Label>
                  <Form.Control
                    type="text"
                    id="endDateField"
                    inputMode="numeric"
                    placeholder="2027-06-14"
                    pattern={DATE_PATTERN}
                    aria-describedby="trip-date-help"
                    value={eDateEdit}
                    onChange={(event)=>setEDateEdit(event.target.value)}
                  />
                </Form.Group>
              </div>
              <Form.Text id="trip-date-help" className="text-muted d-block mb-3">
                Dates use YYYY-MM-DD, like 2027-06-12. Leave the end date empty for a one day trip.
              </Form.Text>
              <Form.Group controlId="tripLocation">
                <Form.Label for="locationField">Trip location</Form.Label>
                <Form.Control
                  type="text"
                  id="locationField"
                  placeholder="Enter trip location"
                  value={locationEdit}
                  onChange={(event)=>setLocationEdit(event.target.value)}
                />
              </Form.Group>
            </section>

            <section className="op-panel" aria-labelledby="trip-activities-heading">
              <h2 id="trip-activities-heading" className="op-panel__title">Coming Soon: Trip Activities</h2>
              {/* <ActivityList
                activities={"activities"}
                tripId={tripId}
                emptyText="No activities yet. Add some to plan your days."
              /> */}
            </section>

            {/* <Button
              as={Link}
              to={`/trips/${tripId}/activities/new`}
              variant="outline-primary"
              className="op-trip__add"
            >
              {isCreate ? 'Add Activities' : 'Add and view Activities'}
            </Button> */}
          </div>

          <Form.Group className="op-panel op-trip__description" controlId="tripDescription">
            <Form.Label className="op-panel__title">Trip description</Form.Label>
            <Form.Control
              as="textarea"
              id="descriptionField"
              placeholder="Enter a trip description"
              value={descEdit}
              onChange={(event)=>setDescEdit(event.target.value)}
            />
          </Form.Group>
        </div>
      </Form>
    </main>
  );
}
