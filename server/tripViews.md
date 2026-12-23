> **Note:** The activity views have not been integrated yet, so they are not covered here.

## The Basics

- **CRUD** means Create, Read, Update and Delete.
- Both views require `Authorization: Token <key>`; without a valid token they return `401`.
- **Scoping** means limiting data to its owner, here the user in `request.user`.
- `TripSerializer` converts trips to and from JSON and validates incoming data.
- **Fields:** `id`, `user`, `name`, `location`, `start_date`, `end_date`, `description`.
- Responses also include `activities`, a nested list that is read-only here.

## AllTrips (`/api/v1/trips/`)

### POST (create)

- Copies the request data and sets `user` to the logged-in user's id.
- **Scoping:** this overwrites any `user` the client sends.
- The serializer validates, then `save()` creates the database row.
- Returns `201` with the new trip, or `400` if the data is invalid.

### GET (read all)

- **Scoping:** `Trip.objects.filter(user=request.user.id)` selects only the user's trips.
- `many=True` tells the serializer to convert a list.
- Returns `200`; a user with no trips gets an empty list.

## ATrip (`/api/v1/trips/<trip_id>/`)

### How scoping works

- The view first filters trips to the current user.
- `get_object_or_404` then looks for `trip_id` inside that filtered set.
- Another user's trip gives `404`, the same as a trip that does not exist.
- Cached reads are the exception, described below.

### GET (read one)

- Checks the Redis cache (fast temporary storage) under `trip_<trip_id>`.
- **Cache hit:** returns the stored trip right away.
- **Cache miss:** does the scoped lookup, then caches the trip for 5 minutes.
- **Odd behavior (will be fixed):** the cache key holds only the trip id.
  - A cache hit skips the ownership check, so any logged-in user can read that trip.

### PUT (full update)

- Does the scoped lookup, sets `user` to the current user, then validates and saves.
- `partial=False` requires `name` and `location`.
- Optional fields that are left out keep their old values.

### PATCH (partial update)

- Does the scoped lookup, then changes only the fields sent (`partial=True`).
- **Odd behavior (will be fixed):** `user` is writable.
  - `extra_kwargs` sits outside the serializer's `Meta` class, so it has no effect.
  - An owner's PATCH can therefore reassign their trip to another user.

### DELETE

- Does the scoped lookup, then deletes the trip and, by cascade, its activities.
- Returns `204 No Content` (success with an empty body).

### Caching after changes

- PUT and PATCH return `200` with the updated trip, or `400` for invalid data.
- **Odd behavior (will be fixed):** PUT, PATCH and DELETE do not clear the cache.
  - GET can return old data, or a deleted trip, for up to 5 minutes.

## Date Handling

- A validator checks that dates are shaped like `YYYY-MM-DD`.
- **Odd behavior (will be fixed):**
  - Only the shape is checked, so impossible dates such as `2026-13-45` pass.
  - `end_date` does not default to `start_date`; if omitted on create, it is empty (`null`).
  - `start_date` defaults to the placeholder `0000-00-00` if omitted on create.
