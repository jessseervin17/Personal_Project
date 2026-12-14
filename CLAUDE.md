# CLAUDE.md — Outdoor Planner

## Ultimate Goal For Claude
You are helping me to learn about the techstack and code I am working with. When I ask you for help in anyway, I want you to help me in a way that helps me learn and understand why its happening. Do not just give me the solution, rather give me hints and talk me through finding the solution.

## Backend Fix Guide (hints only, no solutions)
Each item below is a to-do for me. When I ask about one, follow the Ultimate Goal: ask guiding questions, point me to the right concept or docs page, and let me write the fix. Don't hand over finished code.

**1. Replace `Trip.date` with `start_date` and `end_date`** (`trip_app/models.py:9`). Both will be `CharField`s with a `max_length` and a regex validator enforcing `YYYY-MM-DD`. Hints: what is the exact length of that format, and why does it make a good `max_length`? Look up Django's `RegexValidator` and think about what `^` and `$` do, because without anchors a string like `abc2020-12-03xyz` could pass. Also ask where Django actually runs model validators. Does a plain `Model.save()` run them, or only `full_clean()` and DRF serializers? That tells you where you can trust the rule. A regex only checks the shape, so `2020-13-45` would pass: is that acceptable, or do you want a second check? For the optional end date defaulting to the start date, decide where that logic belongs (the serializer's `validate()`, the model's `save()`, or the view) and weigh the trade-offs. Remember that changing a field means a migration, and think about what happens to existing rows that have a `date`. Finally, work out what else reads `date` (the serializers, the frontend cards, the weather search) and must change with it.

**2. Login returns no token (open question)** (`user_app/views.py:25-38`). We use DRF `TokenAuthentication`, so the frontend needs a token from login. Compare `Register` and `LogIn` in `user_app/views.py`: how does Register get the token into its response, and what does `Token.objects.get_or_create` return? Hint: look at its return type before using it. Decide what the login response should contain and which status code fits (is anything being created?). Also ask yourself why `login(request, user)` is there at all. It creates a session, which token auth doesn't use, so what does it cost you and is it needed? The simpler alternative is making the frontend call `/me/` after login. Compare the two options for round trips and clarity before choosing.

**3. Login robustness** (`user_app/views.py:25-38`). Three separate problems in the same view. (a) What does `authenticate()` return on bad credentials, and what does the next line then do with it? Think about which status code a failed login should return (401 vs 400 vs 500). (b) What happens if the request body has no `email` key? Look at how DRF serializers validate input, and ask whether a serializer could do that job here. (c) The view echoes back `request.data`. What's in it, and who can see the response? Decide what a login response should and shouldn't contain.

**4. Logout and register edge cases** (`user_app/views.py:12-22` register, `:40-47` logout; `user_app/serializers.py:21-22` `get_token`). For logout, what does `user.auth_token.delete()` do if the token row doesn't exist, and can that state happen? Look at Django's `delete()` return values versus raised exceptions, and at `get_or_create` or filtering before deleting. For register, Django ships `AUTH_PASSWORD_VALIDATORS` in settings, but nothing calls them in this flow. Find where `django.contrib.auth.password_validation.validate_password` fits (the serializer's `validate_password` is a natural spot) and ask what error format the frontend would receive.

**5. Primary keys: integers vs UUIDs (open question).** The ER diagram says UUID, the models use auto-incrementing integers. Hints for deciding: integer ids in URLs are guessable (`/trips/1/`, `/trips/2/`), which matters most when authorization checks are missing (see 6 and 7). Look at `models.UUIDField` with `primary_key=True`, `default=uuid.uuid4` and `editable=False`. Check how URL converters change (`<int:...>` vs `<uuid:...>`). Changing a primary key on tables with data is painful, so ask yourself whether this is the moment to just rebuild the dev database. Whichever you choose, one source of truth is needed: update either the models or the diagram so they match.

**6. Anyone can edit or delete anyone's trip (most important)** (`trip_app/views.py:55`, `:67`, `:78`; PATCH is lines 66-75). Look at how `ATrip.get` finds the trip, then at how PUT, PATCH and DELETE do it. What's different? Check what extra keyword arguments `get_object_or_404` accepts besides the model and an id. Then think about what status code a user should see when they ask for a trip that exists but isn't theirs (404 vs 403) and what each one leaks. Also look at PATCH: it doesn't set `user`, and the serializer lets the client send `user`. What could a malicious body do? Fixing item 7 below closes the other half of that hole. Afterwards, test it for real: register two users and try to touch user A's trip with user B's token.

**7. `extra_kwargs` has no effect in `TripSerializer`** (`trip_app/serializers.py:19-22`). Look at the indentation in `trip_app/serializers.py` and compare it to where DRF's docs say `extra_kwargs` and `read_only_fields` live (inside `Meta`). Once it works, `user` is no longer required from the client. Ask what that means for the views that inject `user` into the data. Can you simplify them by passing the user to `serializer.save(...)` instead? Read the DRF docs on "Passing additional attributes to .save()".

**8. Activity ownership** (`trip_app/views.py:87-96` POST; `:125`, `:139`, `:151` PUT/PATCH/DELETE). Three gaps in `trip_app/views.py`: POST doesn't check that `trip_id` belongs to the user; PUT/PATCH/DELETE fetch an activity by id alone; and `trip` is writable so PATCH can move an activity to another trip. The GET views already do the trip-ownership check, so ask whether the write views could reuse that logic. Could a small helper function remove the repetition? For fetching the activity, what two conditions should the lookup match (hint: its own id, and which trip it belongs to)? Test with two users again.

**9. Search: input validation and URL building** (`search_app/views.py:29-51`, URL built near `:39`). The weather view builds the URL by pasting `location`, `date1` and `date2` into a string. Ask what a value like `../` or `?key=` would do to that URL, then look at the `params=` argument of `requests.get` and at URL encoding. Dates should be validated before the external call (the same regex as the model, ideally defined once and shared). The wireframe also says the frontend must stop bad dates, but the backend must not trust that. Also check that required fields exist before using them, and what a missing `date1` does today.

**10. Search: upstream errors and response codes** (`search_app/views.py:12-27` Places, `:29-51` Weather). Look at what Places and Weather return when Google or Visual Crossing fails. Places returns 201 for a read and `None` (so a 500) on exception; Weather returns 200 with `{"detail":"error"}`. What does the frontend need to tell "bad request", "upstream failed" and "success" apart? Look at `response.status_code`, `raise_for_status()` and the `timeout=` argument of `requests` (without it, a hung upstream hangs your gunicorn worker). Think about which exceptions are worth catching and which broad `except Exception` blocks are hiding bugs. Check which status codes fit (e.g. 502 or 504 for upstream trouble). Replace `print` with Python's `logging` while you're there.

**11. Search: GET with a request body, and API-key spending** (`search_app/views.py:31`). `SearchWeather` is a GET but reads `request.data`. Why is that unreliable (some clients, proxies and axios drop bodies on GET)? Look at `request.query_params` and how the frontend would pass them. Separately, every logged-in user can spend your Google and Visual Crossing quota. Read DRF's throttling docs (`UserRateThrottle`, `DEFAULT_THROTTLE_RATES`) and think about what limit makes sense. Redis caching is planned, so think about which identical searches could be cached.

**12. Settings problems** (`outdoor_planner_api/settings.py`: `DEBUG` :30, `ALLOWED_HOSTS` :32, CORS :34, DB host/port :99-100, `MAILERS` :153, duplicates :91-92). (a) `DEBUG = os.environ.get("DEBUG")` returns a string. What is `bool("False")`? Find a safe way to turn an env var into a boolean. (b) `ALLOWED_HOSTS` calls a string method on a value that may be `None`. What default would be safe? (c) `CORS_ALLOW_ALL_ORIGINS=True` accepts any origin. Look at `CORS_ALLOWED_ORIGINS` and ask which origins your frontend will actually use in dev (Vite) and in prod (nginx). (d) The DB host and port are hardcoded. Decide whether they belong in env vars with defaults. (e) `MAILERS` isn't a Django setting, so find the real name. (f) Clean up the duplicate imports and the duplicate `STATIC_URL`.

**13. Docker and startup scripts** (`server/Dockerfile.prod:8`, `start_server_dev.sh`, `start_server_prod.sh`). `Dockerfile.prod` has a `COPY requirements.txt` with no destination, so read the Dockerfile `COPY` syntax and see what's missing. The dev start script runs `makemigrations` on every start: think about why committed migration files are the source of truth and what can go wrong if containers generate them. Neither start script has a shebang line. Env var names with hyphens (`X-GOOG-API-KEY`) can't be exported by most shells: should they be renamed (e.g. underscores) in `.env.example`, settings and the compose files together?

**14. Housekeeping** (debug prints at `trip_app/views.py:18`, `:42`, `search_app/views.py:27`, `:48`; bare `except:` at `trip_app/views.py:48`; stray string at `search_app/models.py:4`). Remove debug `print`s, unused imports and the bare `except:` in `ATrip.get` (what exceptions did you actually expect there?). Delete the stray `"Test"` in `search_app/models.py` and the scratch `practice.py` (which also holds a sample email/password). Add `__pycache__/` and `*.pyc` to `.gitignore` and run `git rm --cached` on the ones already tracked (look up what that flag does). Finally, all `tests.py` files are empty: after fixing 6 and 8, write the two-user ownership tests first (DRF's `APITestCase` and `APIClient.credentials()` are the starting point).

## Project Overview
Outdoor Planner is a fullstack app for outdoor enthusiasts to plan and keep track of outdoor trips in one place. Users create trips (with a name, date, location, description, and activities), search for places to do an outdoor activity, and look up weather at those places on the dates they plan to go.

Users: outdoor enthusiasts who want one easy place to track planned trips and activities.

## Tech Stack
**Infrastructure:** Docker Compose, nginx, gunicorn, Redis (planned, for caching; not set up yet)

**Backend (built, in `server/`):** Django, Django REST Framework, PostgreSQL, psycopg3, Python `requests`
- Django apps: `trip_app`, `activity_app`, `search_app`, project package `outdoor_planner_api`
- Token authentication on everything except register and login

**Frontend (next to build):** React, Vite, nginx, React Bootstrap (styling), axios

**External APIs (called from the backend via `requests`, `search_app`):**
- Google Maps Places API: places for an outdoor activity
- Visual Crossing Weather API: weather for a place on given dates

## Repo Layout
- `server/` — Django backend (`.env.example` holds required env vars)
- `app_outline/` — planning docs and wireframes (source of truth for requirements)
  - `OutdoorPlanner.md`, `user_journey.md`, `user_stories.md`
  - `pages/<Page>/` — wireframe PNG(s) + `user_journey.md` per page
  - `NavBar/Navigation Bar.png`
- `db/Outdoor Planner DB.png` — ER diagram

## Data Model (from `db/Outdoor Planner DB.png`)
The ER diagram shows UUID primary keys, but the current models use Django's default integer `BigAutoField` ids (routes use `<int:...>`). Decide whether to switch to UUIDs.
- **Users:** model is `user_app.Adventurer` (custom `AbstractBaseUser`, `USERNAME_FIELD='email'`), `email` (unique), `password`, plus `is_staff`/`is_active`
- **Trips:** `id`, `user` (FK → Users, one user has many trips), `name`, `location`, `start_date` and `end_date` (both varchar, planned replacement for the single `date`: each with a max length and a regex validator enforcing `YYYY-MM-DD`; end defaults to start), `description`
- **Activities:** `id`, `trip` (FK → Trips, one trip has many activities), `name`, `description`, `equipment` (varchar)

Note: the ER diagram image predates the `description` columns on Trips and Activities. The models already have them and the diagram will be updated. There are no trip notes.

Users get full CRUD on their own trips and activities only, never on anyone else's.

## Backend (`server/`) — state as of a read-only review
**Layout:** `manage.py`, `requirements.txt`, `Dockerfile.dev`/`Dockerfile.prod`, `start_server_dev.sh`/`start_server_prod.sh`, `.env.example`, project package `outdoor_planner_api/`, and apps `user_app`, `trip_app`, `activity_app`, `search_app`. Compose files are one level up (`compose.dev.yml`, `compose.prod.yml`). Python 3.15 slim image; Django 6.1, DRF 3.18, django-cors-headers, gunicorn, psycopg 3, python-dotenv, requests, whitenoise.

**App responsibilities:**
- `user_app`: `Adventurer` model + register/login/logout/me views. `UserManager.create_user` also creates the DRF auth token.
- `trip_app`: `Trip` model and nearly all CRUD views, including the nested activity views.
- `activity_app`: `Activity` model and serializer only (its `views.py`/`urls.py` are empty; activities are routed under trips).
- `search_app`: proxies to Google Places and Visual Crossing using `requests`. No models.

**Settings:** DRF defaults are `TokenAuthentication` + `IsAuthenticated` (header `Authorization: Token <key>`); `AUTH_USER_MODEL='user_app.Adventurer'`; WhiteNoise for static files; CORS allows all origins; Postgres host is hardcoded to `db`, port `5432`. Env var names (see `.env.example`): `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `SECRET_KEY`, `DEBUG`, `ALLOWED_HOSTS`, `X-GOOG-API-KEY`, `X-GOOG-FIELDMASK`, `VISUAL-CROSSING-API-KEY`. Never read `server/.env`; use `.env.example` only.

**Gunicorn:** no config file; flags are in the start scripts (dev: collectstatic, makemigrations, migrate, 3 workers with `--reload`; prod: migrate, 2 workers).

**Models:**
- `Trip`: `user` FK (CASCADE, related_name `trips`), `name`, `location`, `date` (CharField, currently NO validator; to be replaced by `start_date`/`end_date`, see Fix Guide item 1), `description` (CharField 500, optional)
- `Activity`: `trip` FK (CASCADE, related_name `activities`), `name`, `equipment` (optional), `description` (CharField 500, optional)

**Serializers:** `AdventurerSerializer` (email, write-only password, read-only token), `TripSerializer` (includes nested read-only `activities`), `ActivitySerializer`. Views inject `user`/`trip` into the data because those fields are writable.

**Endpoints** (root `outdoor_planner_api/urls.py`):

| Method | Path | Auth | Notes |
|---|---|---|---|
| POST | `/api/v1/auth/register/` | no | creates user + token, returns email and token |
| POST | `/api/v1/auth/login/` | no | authenticates, creates/gets token; see Known Issues |
| POST | `/api/v1/auth/logout/` | yes | deletes token, 204 |
| GET, PATCH | `/api/v1/auth/me/` | yes | email + token; partial update |
| GET, POST | `/api/v1/trips/` | yes | list own trips / create trip |
| GET, PUT, PATCH, DELETE | `/api/v1/trips/<trip_id>/` | yes | one trip |
| GET, POST | `/api/v1/trips/<trip_id>/activities/` | yes | list / create activities for a trip |
| GET, PUT, PATCH, DELETE | `/api/v1/trips/<trip_id>/activities/<activity_id>/` | yes | one activity |
| POST | `/api/v1/search/places/` | yes | forwards request body unchanged to Google Places `searchText` (frontend must send Google's body, e.g. `textQuery`) |
| GET | `/api/v1/search/weather/` | yes | reads `location`, `date1` (required), `date2` (optional, defaults to `date1`) from the request body, calls Visual Crossing timeline API |

Scoping to the current user is done with `.filter(user=request.user.id)` inside views; there is no `get_queryset` or custom permission class.

**Tests/migrations:** all `tests.py` files are empty stubs (no tests). Migrations exist for `user_app` (0001, 0002), `trip_app` (0001), `activity_app` (0001) and match the models.

### Known Issues
Open backend problems are tracked only in the "Backend Fix Guide" at the top of this file (with file and line references). Line numbers are from the original review and may drift as code changes. Update or delete items there as they get fixed; do not duplicate them here.

## Auth and Permissions
- Authentication uses DRF's `TokenAuthentication` (not JWT, not sessions); the frontend sends `Authorization: Token <key>` with axios. Register and login are the only unauthenticated endpoints/pages.
- Register and login both land the user on the Home page on success.
- Every other page/endpoint requires a valid token and scopes data to the requesting user.

## Pages and Navigation
**Navbar** (every page except Login and Register): Home, Search, Add a Trip, then the user's email with a Logout button beneath it.

**Login:** email + password, "Start your adventure!" button, "Register here!" link. Goes to Home on success.

**Register:** email + password, "Start your adventure!" button, "Login here!" link. Goes to Home on success.

**Home:** title "Outdoor Planner"; search button (top, "Search weather and places for outdoor trips!") and "Add a trip" button (top right). Centered "My Trips" title above a horizontally scrollable bar (left/right arrows) of trip cards. Each card shows trip date, name, location and a "View trip" button.

**Trip pages** (two wireframes):
- *Create Trip* ("Create your next adventure..."): Create Trip button; trip info (name, date, location); large trip description box; trip activities list (each with Edit/Cancel) and an "Add Activities" button.
- *Update Trip* (also the trip view): Options row with Update Trip, Cancel Trip, and a "Mark trip complete" checkbox (Cancel and Mark complete both delete the trip); header "Trip name to Trip Location"; trip info (name, date, location); trip description; activities list (each with Edit/Cancel); "Add and view Activities" button.

**Activity pages** (two wireframes, each reached from a trip page):
- *Create Activity:* name, description, equipment, "Add activity" checkbox/button, "Back to trip".
- *Update Activity:* shows activity name, description, equipment, "Update Activity" and "Back to trip".
- Each activity can have a list of equipment. Activities can be added from the create-trip or update-trip page; update/read/delete happen on the activity page via an activity's view button on the trip's update page.

**Search page** ("Search Weather and Locations"): one page for both searches.
- Radio/checkbox choice: Search Weather or Search Places; the input fields change with the choice.
- Left panel: saved "Place Name: Postal Code" reference list (multiple allowed), search options, Search button. Right panel: displays results.
- *Search places:* free-text description of place + activity + relative location (e.g. "Park with good fishing spots near 'city', 'state', 'country'").
- *Search weather:* start date (required), end date (optional), place postal code. Dates MUST be `YYYY-MM-DD` (e.g. `2020-12-03`). A format message is shown, and the frontend must enforce the format so malformed dates never reach the weather API call.
- Place results can be saved (place name + postal code) onto the search page as a reference for weather searches. This is NOT saved to the database.

## Core Workflow (user journey)
Log in/register → land on Home and view trips → decide to plan a trip → search places (e.g. kayaking near me) → search weather at a chosen place on the intended dates → create the trip using that info → add activities → view the trip from Home → update it if needed → log out.

## User Stories (summary)
Create, edit, delete, and view trips; view all trips in one place; add activities, equipment, location, and date to a trip; view a separate trip page showing details, activities, location, and date; search weather (by date, by place, by place and date); search for places for an outdoor activity.

## Design Decisions
- **No trip notes.** The "add notes to a trip" user story is dropped; the trip description is the only free-text field.
- **No "complete" status.** "Mark trip complete" and "Cancel Trip" both simply DELETE the trip. They are friendly wording for the same delete action. Likewise "Cancel" on an activity row deletes that activity.
- **Trip dates are two varchar fields, `start_date` and `end_date`** (replacing the single `date`), each with a max length and a regex validator enforcing `YYYY-MM-DD`. The end date is optional and defaults to the start date when the user omits it. How to enforce the format on the frontend is still to be figured out.
- **Create Trip flow:** activities are NOT saved until the trip itself is created. They stay in the form's local state until the trip is submitted.
- **Docker/run commands:** a section will be added once the Docker Compose setup exists.

## Conventions / Notes
- Treat `app_outline/` as the requirements source of truth; flag conflicts rather than silently picking one.
- Backend is built first; the React frontend is the next phase.
- Do not change code unless asked. Follow the Ultimate Goal above: guide with hints and explain the why instead of handing over finished solutions.
