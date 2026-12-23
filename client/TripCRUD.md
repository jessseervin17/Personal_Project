> **Disclaimer:** CRUD with activities was put off to focus on deployment, getting HTTPS and
> domain names, and figuring out the Redis configuration.

# Trip CRUD

## Overview

- Logged-in users can create, list, view, update and delete trips.
- A trip has a name, location, start date, optional end date and optional description.
- Dates are typed as `YYYY-MM-DD`. Viewing and editing happen on the same screen.

## Pages and Components

### Page map (`client/src/pages`)

- **`HomePage.jsx`** (`/home`): lists your trips.
  - Uses `TripCarousel` (in `components/Carousel`), which renders a `TripCard` per trip.
  - Goes to `/trips/new`, `/search`, or `/trips/:tripId` through "View trip".
- **`TripCreatePage.jsx`** (`/trips/new`): creates a trip.
  - Uses `TripEditor`, which renders `PageHeading`. Returns to `/home`.
- **`TripDetailPage.jsx`** (`/trips/:tripId`): views, updates and deletes a trip.
  - Uses the same `TripEditor` and `PageHeading`. Returns to `/home`.
- **Activity pages:** placeholders that use `ActivityEditor`, which renders `PageHeading`.

### How the pages share data

- `App.jsx` keeps `trips` in state and passes it to pages through `<Outlet>` context.
- The root loader `theLoader` (in `router.jsx`) fills it on first load.
- The route loader `aTrip` fetches the single trip before the detail page shows.
- `NavBar`, rendered by `App.jsx`, links to Home and "Add a Trip" from any page.

## How It Works

### Supporting files

- `client/src/utilities.jsx`: `getTrips`, `aTrip`, `createTrip`, `updateTrip`, `removeATrip`.
- `server/trip_app/views.py`: `AllTrips` (list, create), `ATrip` (read, update, delete).
- `server/trip_app/serializers.py`: `TripSerializer` validates and returns trip JSON.
- `server/trip_app/models.py`: the `Trip` model, owned by one user.

### Read all trips

- `getTrips()` sends `GET /api/v1/trips/`; the server returns only your trips.
- `HomePage` shows an empty message or the carousel, with 3, 2 or 1 cards per slide.

### Create

- `TripEditor` keeps each field in state and calls `createTrip()` on submit.
- `POST trips/` sets the owner from your token, validates and saves (`201`).
- `addTrip` adds it to `trips`, then the app goes to `/home`.

### Read one

- `aTrip` sends `GET trips/<id>/`.
- The server checks the Redis cache first, otherwise searches your trips.
- A database result is cached for 5 minutes; the form starts with the trip's values.

### Update

- `updateTrip()` sends every field with `PUT trips/<id>/`.
- The server looks only among your trips; `updatingTrip` then swaps it in `trips`.

### Delete

- "Cancel Trip" calls `removeATrip()`, which sends `DELETE trips/<id>/` (`204`).
- `removeTrip` filters it out of `trips`. Its activities are deleted with it.

## Odd Behaviors

Found by reading the code; nothing was run. Most serious first.

### Security

- **Cached trips skip the owner check:** the cache key holds only the trip `id`.
  - For up to 5 minutes, another logged-in user can read it.
  - **Look into:** authorization order and cache keys.
- **Activity endpoints skip ownership checks:** the API is live without a finished UI.
  - Create, edit and delete are exposed. **Look into:** how the `GET` views scope lookups.
- **`PATCH` can give a trip away:** `extra_kwargs` is outside `Meta`, so it is ignored.
  - **Look into:** serializer `Meta` options.

### Stale data and forms

- **Old or deleted trips keep showing:** updates and deletes never clear the cache.
  - Saving a stale form overwrites newer values. **Look into:** cache invalidation.
- **A bad trip link crashes the page:** `aTrip` returns `null` and `trip.id` throws.
  - **Look into:** route `errorElement`.
- **Buttons:** "Mark trip complete" does nothing; "Cancel Trip" deletes without asking.
