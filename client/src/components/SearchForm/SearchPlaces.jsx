import Form from 'react-bootstrap/Form';

export function SearchPlaces() {
  return (
    <>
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
    </>
  )
}
