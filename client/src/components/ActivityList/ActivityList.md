# ActivityList

## Purpose
- Lists a trip's activities, each with Edit and Cancel buttons, or an empty-state message.
- Presentation only: Edit navigates, Cancel has no handler yet (as the source comment says).

## Imports
- `Button` (react-bootstrap) and `Link` (react-router), plus `App.css`.

## Props
- `activities` (array): objects with `id` and `name`.
- `tripId` (string or number): used to build the Edit URL. In create mode TripEditor passes `'new'`.
- `emptyText` (string): message shown when the list is empty.

## State and handlers
- None.

## JSX structure
### Early return for empty list
- `if (activities.length === 0) return <p class="op-empty">{emptyText}</p>`. An early return keeps the main JSX free of conditionals, and the empty screen tells the user what to do.
### `<ul class="op-activity-list">`
- `activities.map(...)` returns one `<li>` per activity.
- `key={activity.id}`: React uses the key to track list items between renders; it must be stable and unique.
### Each `<li>`
- `<span class="op-activity-list__name">` activity name.
- Edit: `<Button as={Link} to={`/trips/${tripId}/activities/${activity.id}`} size="sm" variant="outline-primary">`.
- Cancel: `<Button size="sm" variant="outline-danger">` with no `onClick`.
- Both have `aria-label` that includes the activity name, because three buttons that all say "Edit" are indistinguishable to a screen reader.

## Styling (App.css)
- `.op-activity-list`, `__item` (bordered row that wraps on narrow widths), `__name`, `__actions`, and `.op-empty`.

## Used by
- `components/TripEditor` (Trip activities panel). Index: `export { default } from './ActivityList'`.

## Key points
- Wire Cancel later by adding an `onClick` prop passed down from a parent.
- `aria-label` overrides the visible text for assistive tech, so keep it a superset of the visible text.
- Lists are `ul/li`, which gives screen readers an item count for free.
- `size="sm"` buttons are still given a 44px minimum height in App.css for touch targets.
