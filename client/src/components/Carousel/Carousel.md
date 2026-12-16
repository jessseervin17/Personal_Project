# Carousel (exported as TripCarousel)

## Purpose
- The horizontally paged "My Trips" bar on Home: several trip cards per slide with left/right arrows.
- The file is `Carousel.jsx`, but the default export is `TripCarousel`. This avoids a name clash with the imported react-bootstrap `Carousel` component.

## Imports
- `useEffect`, `useState` from React.
- `Carousel` from `react-bootstrap/Carousel`: handles slide transitions, controls and indicators.
- `TripCard` from `../TripCard`, and `App.css`.

## Props
- `trips` (array, default `[]`): trip objects passed to `TripCard`.

## Helper hook: `useCardsPerSlide`
### State
- `const [count, setCount] = useState(calc)`: passing the function `calc` (not `calc()`) makes React call it once for the initial value (lazy initializer).
### Effect
- Adds a `resize` listener that recalculates, and returns a cleanup that removes it. The empty dependency array `[]` means it runs once on mount.
### Breakpoints
- 3 cards at width 992 or more, 2 at 640 or more, otherwise 1. These match the CSS media queries on `.op-carousel__row`.

## Helper component: `Arrow`
- Inline SVG chevron; `direction` chooses the path. Passed to react-bootstrap as the control icons. `stroke="currentColor"` lets CSS color it.

## Slide chunking
- A loop `for (i = 0; i < trips.length; i += perSlide)` pushes `trips.slice(i, i + perSlide)` into `slides`.
- Why: react-bootstrap's Carousel shows one `Carousel.Item` at a time, so each item holds a group of cards.
- When the window resizes, `perSlide` changes and the slides regroup.

## JSX structure
### `<Carousel>` props
- `interval={null}`: no auto-advance (better for accessibility and reading).
- `indicators`/`controls`: only shown when there is more than one slide.
- `prevIcon`/`nextIcon`: custom arrow elements; `prevLabel`/`nextLabel`: screen-reader text.
### Each slide
- `<Carousel.Item key={group[0].id}>` with a `<ul class="op-carousel__row" aria-label="Trips 1 of 3">` and an `<li>` per `TripCard`.

## Styling (App.css)
- `.op-carousel` (gutters for arrows, flex column so indicators sit below), `__arrow` (round button), `__row` (CSS grid with 1, 2 or 3 columns), `.carousel-indicators` overrides.

## Used by
- `pages/HomePage.jsx` as `<TripCarousel trips={mockTrips} />`. Index: `export { default } from './Carousel'`.

## Key points
- Unused: `useCardsPerSlide` calls `calc` in the effect without listing it as a dependency (fine, it has no outside inputs).
- Keys use the first trip's id; if the slide grouping changes, keys change and slides remount.
- Layout (grid columns) and logic (chunk size) must be kept in sync by hand.
- `window.innerWidth` is read in the browser only; there is no server rendering here.
