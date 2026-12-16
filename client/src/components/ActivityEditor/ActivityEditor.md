# ActivityEditor

## Purpose
- One form layout for both the Create Activity and Update Activity pages. A `mode` prop picks the text and starting values.
- Presentation only: submit is blocked and nothing is saved.

## Imports
- `Button`, `Form` (react-bootstrap); `Link` (react-router); `PageHeading`; `App.css`.

## Props
- `mode` (`'create'` or anything else, treated as update): switches wording and defaults.
- `tripId` (string or number): the "Back to trip" target.
- `activity` (object, update mode only): `name`, `description`, `equipment`.

## Derived value
- `const isCreate = mode === 'create'`: computed on each render; no state needed because it comes straight from props.

## Handlers
- `onSubmit={(e) => e.preventDefault()}`: stops the browser from reloading the page on submit.

## JSX structure
### `<main class="op-page op-activity">`
- The page's main landmark (so each page has exactly one `main`).
### `PageHeading` banner
- "Create an activity!" or the activity name.
### `<Form class="op-panel op-activity__form" aria-label=...>`
- `Form.Group controlId="..."` ties each label to its input by generating matching `id`/`htmlFor`; clicking the label focuses the field.
- Name: `Form.Control type="text"`.
- Description: `Form.Control as="textarea" rows={5}`.
- Equipment: textarea plus `Form.Text id="equipment-help"`; the input's `aria-describedby` points at it so the hint is read aloud.
- `defaultValue={isCreate ? '' : activity.x}`: an uncontrolled input with an initial value (the DOM owns the text).
### Actions row
- Submit `Button type="submit"`: "Add activity" or "Update Activity".
- `Button as={Link} to={`/trips/${tripId}`}`: "Back to trip".

## Styling (App.css)
- `.op-page`, `.op-activity` (narrow 760px column), `.op-panel`, `.op-activity__form`, `.op-activity__actions` (buttons stack on phones).

## Used by
- `pages/ActivityCreatePage.jsx` (mode create) and `pages/ActivityUpdatePage.jsx` (mode update, with a `key` so the form resets per activity). Index: `export { default } from './ActivityEditor'`.

## Key points
- `defaultValue` only applies on first render; that is why the page passes a `key` to remount on change.
- Later, switch to controlled inputs (`value` + `onChange`) when saving is added.
- In update mode, `activity` must be provided or `activity.name` will throw.
- The Add button is a normal submit button (the wireframe's checkbox was turned into a button).
