# TripEditor

## Purpose
- One layout for the Create Trip and Update Trip wireframes, switched by `mode`.
- Presentation only: submit is prevented, Cancel/Mark complete do nothing.

## Imports
- `Button`, `Form` (react-bootstrap), `Link` (react-router), `ActivityList`, `PageHeading`, `App.css`.
- Module constant `DATE_PATTERN = '\\d{4}-\\d{2}-\\d{2}'`: regex string for the `pattern` attribute (the browser anchors it to the whole value).

## Props
- `trip` (object): `id`, `name`, `location`, `startDate`, `endDate`, `description`, `activities`. In create mode it is a blank trip with queued activities.
- `mode` (`'create'` or update).

## Derived values
- `isCreate = mode === 'create'`.
- `tripId = isCreate ? 'new' : trip.id`: the "new" id lets activity links work before a trip exists (route `/trips/new/activities/new`).

## Handlers
- `onSubmit={(e) => e.preventDefault()}` on the `<Form>`.

## JSX structure
### Options row (`op-trip__options`)
- Create: one "Create Trip" submit button.
- Update: `Options` heading, "Update Trip" (submit), "Cancel Trip" (`type="button"`, so it does not submit), and a `Form.Check type="checkbox"` "Mark trip complete".
- A fragment `<>...</>` groups the update-only elements without an extra wrapper.
### Banner
- `PageHeading` showing "Create your next adventure..." or `Name to Location`.
### Layout grid (`op-trip__layout`)
#### Left column (`op-trip__side`)
- Trip info `<section aria-labelledby="trip-info-heading">`: name, start date, end date, location. Dates are text inputs with `pattern`, `inputMode="numeric"`, and `aria-describedby="trip-date-help"` pointing at the format hint.
- Activities `<section>` with `ActivityList` and an `emptyText`.
- "Add Activities" / "Add and view Activities": `Button as={Link}` to `/trips/${tripId}/activities/new`.
#### Right column
- `Form.Group className="op-panel op-trip__description"` with a `Form.Label` styled as a panel title and a textarea.

## Styling (App.css)
- `.op-trip`, `__options`, `__options-title`, `__complete`, `__layout` (two columns from 992px), `__side`, `__dates`, `__add`, `__description`, plus `.op-panel` and `.op-panel__title`.

## Used by
- `pages/TripCreatePage.jsx` (mode create) and `pages/TripDetailPage.jsx` (mode update, keyed by `tripId`). Index: `export { default } from './TripEditor'`.

## Key points
- Sections use `aria-labelledby` so each panel is a named landmark region.
- `fieldset/legend` was avoided because the legend sits on the border by default; headings are used instead.
- `defaultValue` inputs are uncontrolled; the `key` on the page resets them when the route param changes.
- The wireframe's single date became start plus optional end, as in the CLAUDE.md design decision.
- `pattern` is client-side only; the backend must still validate dates.
