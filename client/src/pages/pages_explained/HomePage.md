# HomePage

## Purpose and route
- Route: `/home`. Login and register both end here.
- Shows the "Outdoor Planner" title, a search button, an "Add a trip" button, a "My Trips" heading and a carousel of trip cards.
- User journey: land on Home, review trips, then search or add a trip, or open a trip.

## Imports
- `Button` from `react-bootstrap/Button`; `Link` from `react-router`.
- `TripCarousel` from `../components/Carousel` (the component file is `Carousel.jsx`).
- `mockTrips` from `../data/mockData`; `App.css`.
- Commented-out `import React`.

## Local component: `SearchIcon`
- Inline SVG magnifier, `aria-hidden` because the button text already says what it does. `stroke="currentColor"` follows the button's text color.

## Hooks and handlers
- None. The page is static presentation.

## JSX structure
### `<main class="op-page op-home">`
- The one main landmark for the page.
### `<header class="op-home__hero">`
- `<h1>` "Outdoor Planner".
- Actions: `Button as={Link} to="/search"` (yellow, icon plus long text) and `Button as={Link} to="/trips/new"` ("Add a trip"). `as={Link}` keeps navigation client-side.
### `<section aria-labelledby="my-trips-heading">`
- `<h2 id="my-trips-heading" class="op-heading op-heading--center">` "My Trips".
- Conditional: `mockTrips.length > 0 ? <TripCarousel trips={mockTrips} /> : <p class="op-empty">...`. The empty message invites the user to add a trip.

## Mock data used
- `mockTrips` (7 sample trips) passed to the carousel.

## Styling (App.css)
- `.op-page`, `.op-home__hero` (dark banner), `__title`, `__actions`, `__search`, `__add` (button color overrides), `__trips`, `.op-heading--center`, `.op-empty`.

## Related docs
- [Carousel](../../components/Carousel/Carousel.md) and [TripCard](../../components/TripCard/TripCard.md).

## Key points
- The heading outline is h1 (title), h2 (My Trips), h3 (card names).
- `aria-labelledby` ties the section to its heading.
- Buttons wrap to a new line on narrow screens (flex-wrap).
- Real data would come from an API call in a loader or effect; here it is constant.
