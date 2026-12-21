// import React from 'react'
import Form from 'react-bootstrap/Form';

export function SearchWeather({ DATE_PATTERN }) {
  return (
    <>
        <p className="op-callout" id="date-format">
            Dates must be in the format: <span className="text-nowrap">YYYY-MM-DD</span><br />
            Ex: 2020-12-03
        </p>
        <Form.Group className="mb-3" controlId="startDate">
            <Form.Label>Start date (required)</Form.Label>
            <Form.Control
                type="text"
                id="startDate"
                value="HEELLLLOOOOOO!!!!"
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
  )
}
