# ActivityUpdatePage

## Purpose and route
- Route: `/trips/:tripId/activities/:activityId`.
- Shows the Update Activity form, prefilled with one activity. Reached from the Edit button in a trip's activity list.

## Imports
- `useParams` from `react-router`.
- `ActivityEditor` from `../components/ActivityEditor`.
- `getActivity`, `getTrip` from `../data/mockData`.

## Hooks
- `const { tripId, activityId } = useParams()`: both URL segments, as strings.

## Mock data used
- `getTrip(tripId)` finds a trip in `mockTrips` by id (falls back to the first trip if not found).
- `getActivity(trip, activityId)` finds the activity in that trip (falls back to the first mock activity).
- Because of the fallbacks, any id shows something. A real API would show a "not found" state instead.

## What it renders
- `<ActivityEditor key={`${tripId}-${activityId}`} mode="update" tripId={tripId} activity={activity} />`.
- `mode="update"`: prefilled fields, activity name as heading, "Update Activity" button.
- `activity`: the object whose `name`, `description`, `equipment` fill the inputs.
- `key`: changes when the URL changes so the form remounts. The inputs use `defaultValue`, which only applies on first render.
- Form internals: [ActivityEditor](../../components/ActivityEditor/ActivityEditor.md).

## Key points
- `key` is the standard way to reset uncontrolled form state.
- Lookup happens on every render; cheap here because the data is a small array.
- No handlers: Update Activity only prevents the default submit.
- Both pages, create and update, share one component so the layouts cannot drift apart.
