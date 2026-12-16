# TripCard

## Purpose
- Shows one trip as a card: date, name, location and a "View trip" link.
- Rendered once per trip inside each carousel slide.

## Imports
- `Button` from `react-bootstrap/Button`: styled button that can render as another element.
- `Link` from `react-router`: client-side navigation without a page reload.
- `formatTripDate` from `data/mockData`: turns `startDate`/`endDate` into text like `Jun 12, 2027 to Jun 14, 2027`.
- `App.css`: the `op-trip-card` styles.

## Props
- `trip` (object): needs `id`, `name`, `location`, `startDate`, `endDate`.

## State and handlers
- None. The card is a pure function of its `trip` prop.

## JSX structure
### `<article class="op-trip-card" aria-label={trip.name}>`
- `article` marks a self-contained item; `aria-label` gives screen readers a name for it.
### Date row
- `<p class="op-trip-card__date">` holds a `<time dateTime={trip.startDate}>`; the `dateTime` attribute is machine readable, the text is for people.
### Body
- `<h3>` trip name. It is `h3` because the Home page has `h1` (title) then `h2` ("My Trips").
- Location line: an inline SVG pin with `aria-hidden="true"` (decorative) plus a `<span>` with the text. `fill="currentColor"` makes the icon follow the text color.
- `<Button as={Link} to={`/trips/${trip.id}`} variant="outline-primary" className="mt-auto">`: `as={Link}` makes the button a real link, so it navigates and can be opened in a new tab. `mt-auto` (Bootstrap utility) pushes it to the card bottom in the flex column.

## Styling (App.css)
- `.op-trip-card`: card box, flex column, equal height in the grid.
- `.op-trip-card__date`: the trail-blaze yellow band.
- `.op-trip-card__body`, `__name`, `__location`: spacing and the lake-colored pin.

## Used by
- `components/Carousel` (inside `<li>` items). Index file: `export { default } from './TripCard'`.

## Key points
- `Button as={Link}` is the pattern for link-styled-as-button; avoid nesting a `<button>` in a `<Link>`.
- Heading levels follow the page outline (h1, h2, h3), not the visual size.
- Decorative SVGs get `aria-hidden`; meaningful text stays real text.
- Pure presentational component: data in through props, nothing stored.
