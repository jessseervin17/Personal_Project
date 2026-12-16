import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { Link } from 'react-router';
import PageHeading from '../PageHeading';
import '../../App.css';

// One layout for the Create Activity and Update Activity wireframes. Presentation only.
export default function ActivityEditor({ mode, tripId, activity }) {
  const isCreate = mode === 'create';
  return (
    <main className="op-page op-activity">
      <PageHeading className="op-heading--banner">
        {isCreate ? 'Create an activity!' : activity.name}
      </PageHeading>

      <Form
        className="op-panel op-activity__form"
        onSubmit={(e) => e.preventDefault()}
        aria-label={isCreate ? 'Create activity' : 'Update activity'}
      >
        <Form.Group className="mb-3" controlId="activityName">
          <Form.Label>Activity name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter activity name"
            defaultValue={isCreate ? '' : activity.name}
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="activityDescription">
          <Form.Label>Activity description</Form.Label>
          <Form.Control
            as="textarea"
            rows={5}
            placeholder="Enter a description of the activity"
            defaultValue={isCreate ? '' : activity.description}
          />
        </Form.Group>
        <Form.Group className="mb-4" controlId="activityEquipment">
          <Form.Label>Equipment</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            placeholder="Enter equipment for the activity"
            aria-describedby="equipment-help"
            defaultValue={isCreate ? '' : activity.equipment}
          />
          <Form.Text id="equipment-help" className="text-muted">
            List each item you need to bring, separated by commas.
          </Form.Text>
        </Form.Group>

        <div className="op-activity__actions">
          <Button type="submit" variant="primary">
            {isCreate ? 'Add activity' : 'Update Activity'}
          </Button>
          <Button as={Link} to={`/trips/${tripId}`} variant="outline-primary">
            Back to trip
          </Button>
        </div>
      </Form>
    </main>
  );
}
