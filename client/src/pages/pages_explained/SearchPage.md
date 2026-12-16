# SearchPage

## Purpose and route
- Route: `/search`, from the navbar and the Home search button.
- "Search Weather and Locations": choose Weather or Places, fill in the options, press Search, see results.
- Presentation only: the Search button does not call the API and the results are mock data.
- User journey: look up places, check weather on the dates, then create the trip.

## Imports
- `useState` from React.
- `Button`, `Form` from react-bootstrap; `PageHeading` from `../components/PageHeading`.
- `mockPlaceResults`, `mockSavedPlaces`, `mockWeatherResults` from `../data/mockData`; `App.css`.

## Module constant
- `DATE_PATTERN = '\\d{4}-\\d{2}-\\d{2}'`: regex text for the `pattern` attribute, enforcing `YYYY-MM-DD` shape in the browser. It does not check real calendar dates, and the backend must validate too.

## Helper components
### `WeatherResults`
- `table-responsive` wrapper, a visually hidden `<caption>` for screen readers, `th scope="col"` headers and a row per day (`key={day.date}`). `th scope="row"` makes the date the row label.
### `PlaceResults`
- `ul` with a card-like `li` per place: name (h3), address, rating line, summary and a "Save place" button. `aria-label` includes the place name; `toLocaleString()` formats the review count with commas. The button does nothing yet.

## State
- `const [mode, setMode] = useState('weather')`: which search is active. State is needed because the form fields and results change when the user switches.

## JSX structure
### Heading and layout
- `<main class="op-page op-search">`, `PageHeading` banner, `.op-search__layout` grid (one column on mobile; controls plus results from 992px).
### Mode panel
- A `div role="radiogroup"` labelled by an h2, with two `Form.Check type="radio"`: shared `name="search-mode"`, `checked={mode === ...}` and `onChange={() => setMode(...)}`. These are controlled inputs: React state is the source of truth.
### Options form
- `<Form onSubmit={(e) => e.preventDefault()}>`.
- Saved places: `mockSavedPlaces.map` rendering "Place Name" and postal code.
- Search options: conditional on `mode`.
  - Weather: a format callout (`id="date-format"`), start date (required), end date (optional), postal code. Date inputs use `pattern` and `aria-describedby="date-format"`.
  - Places: one textarea with example placeholder and help text.
- `Button type="submit" className="w-100"`: Search.
### Results panel
- `<section aria-live="polite">` so changes are announced; heading and component depend on `mode`.

## Styling (App.css)
- `.op-search__layout`, `__controls`, `.op-mode`, `.op-saved*`, `.op-options`, `.op-callout`, `.op-results`, `.op-table`, `.op-results-list`, `.op-result*`.

## Key points
- Only `mode` is state; inputs are uncontrolled for now.
- A real version would add controlled fields, an axios call and loading/error states.
- Dates must be `YYYY-MM-DD`; the callout and `pattern` explain and enforce it.
- `fieldset`/`legend` was avoided in favor of headings plus ARIA labels.
- Ternaries switch the form and results; each branch is one clear block.
- Weather caption text is hardcoded to the mock location.
- Not state: results are always shown; there is no empty state yet.
