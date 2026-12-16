# ActivityCreatePage

## Purpose and route
- Route: `/trips/:tripId/activities/new` (child of the App route in `router.jsx`).
- Shows the Create Activity form for a trip. It is reached from the "Add Activities" / "Add and view Activities" button on a trip page.
- User journey: trip page, then add an activity, then "Back to trip".

## Imports
- `useParams` from `react-router`: reads the URL parameters.
- `ActivityEditor` from `../components/ActivityEditor`: the shared form layout.

## Hooks
- `const { tripId } = useParams()`: returns an object of the params in the matched route path. Here `tripId` is the `:tripId` segment (a string; it is `'new'` when coming from the Create Trip page).

## What it renders
- `<ActivityEditor mode="create" tripId={tripId} />`.
- `mode="create"`: blank fields and the "Create an activity!" heading.
- `tripId`: so the "Back to trip" button links to `/trips/<tripId>`.
- No mock data is needed, since the form starts empty.
- Details of the form are in [ActivityEditor](../../components/ActivityEditor/ActivityEditor.md).

## Key points
- A page is just a route-level component: it reads the URL and hands plain props to a shared component.
- `useParams` values are always strings.
- The static route `/activities/new` wins over `/activities/:activityId` because react-router ranks static segments higher.
- There are no handlers and no state; nothing is saved.
