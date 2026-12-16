# TripDetailPage

## Purpose and route
- Route: `/trips/:tripId`, reached from the "View trip" button on a trip card.
- The combined view and update page: Options row (Update Trip, Cancel Trip, Mark trip complete), "Trip name to Trip Location" header, info, description and activities.

## Imports
- `useParams` from `react-router`.
- `TripEditor` from `../components/TripEditor`.
- `getTrip` from `../data/mockData`.

## Hooks
- `const { tripId } = useParams()`: the `:tripId` segment as a string.

## Mock data used
- `getTrip(tripId)` compares `String(t.id) === String(id)` in `mockTrips`, with a fallback to the first trip. String conversion is needed because URL params are strings and mock ids are numbers.

## What it renders
- `<TripEditor key={tripId} mode="update" trip={getTrip(tripId)} />`.
- `mode="update"`: prefilled inputs and the Options row.
- `key={tripId}`: remounts the editor when you move from one trip to another, which resets the `defaultValue` inputs.
- Internals: [TripEditor](../../components/TripEditor/TripEditor.md).

## Key points
- Static `/trips/new` is matched before `/trips/:tripId`, so "new" never reaches this page.
- Fallback to the first trip hides bad ids in the mock; a real page should show "not found".
- "Cancel Trip" and "Mark trip complete" both mean delete in the design, but neither is wired.
- Mock data only: no API call.
