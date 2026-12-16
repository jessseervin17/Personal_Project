# TripCreatePage

## Purpose and route
- Route: `/trips/new`, linked from the navbar's "Add a Trip" and the Home "Add a trip" button.
- Shows the Create Trip form ("Create your next adventure...").
- User journey: plan a trip, fill in info, queue activities, create the trip.

## Imports
- `TripEditor` from `../components/TripEditor`.
- `mockActivities` from `../data/mockData`.

## Module constant: `blankTrip`
- Defined outside the component, so it is created once, not on every render.
- Fields: `id: 'new'`, empty `name`, `location`, `startDate`, `endDate`, `description`.
- `activities: mockActivities.slice(0, 2)`: two sample activities, to show how queued activities look. In the real app they would live in local state until the trip is submitted (project design decision).

## Hooks and handlers
- None.

## What it renders
- `<TripEditor mode="create" trip={blankTrip} />`.
- `mode="create"`: empty inputs, a "Create Trip" button, "Add Activities" link to `/trips/new/activities/new`.
- Internals: [TripEditor](../../components/TripEditor/TripEditor.md); the list: [ActivityList](../../components/ActivityList/ActivityList.md).

## Key points
- The id `'new'` makes activity links work before a trip exists.
- The source comment says "queued in local state"; at present it is just constant data.
- Nothing is saved on submit.
- The same component serves update mode; only the props differ.
