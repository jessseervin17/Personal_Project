# CLAUDE.md — Outdoor Planner

## Ultimate Goal For Claude
You are helping me to learn about the techstack and code I am working with. When I ask you for help in finding the reason for an error, I want you to report it to me in a way that helps me learn and understand why its happening. Do not just give me the solution, rather give me hints and talk me through finding it.

## Overview
Outdoor Planner is a full-stack app for outdoor enthusiasts to plan and track outdoor trips in one place. Planning trips is hard because it involves many steps; this app puts the tools together.

Users can:
- Create, view, edit, and delete their own trips (name, date, location, description).
- Add activities to a trip, each with a name, description, and equipment list.
- Search for places good for an outdoor activity, and for weather at a place on a date. Both come from external Places and Weather APIs, which the Django backend calls with `requests` and proxies to the frontend. Providers are **not decided yet**.

Source-of-truth docs live in `app_outline/`: `OutdoorPlanner.md`, `user_journey.md`, `user_stories.md`, plus per-page `user_journey.md` files and wireframe PNGs under `app_outline/pages/`. The NavBar wireframe is `app_outline/NavBar/Navigation Bar.png`. The DB ERD is `db/Outdoor Planner DB.png`. Read the relevant wireframe before building or changing a page.

## Tech Stack
- **Backend:** Django 6.1, Django REST Framework (TokenAuthentication), psycopg 3, requests, gunicorn, whitenoise, django-cors-headers, python-dotenv.
- **Frontend:** React 19, Vite, `react-router` (v8), react-bootstrap + bootstrap, axios, oxlint.
- **Infra:** Docker Compose (`compose.dev.yml`, `compose.prod.yml`), nginx (serves the built SPA and proxies `/api/` to `backend:8000`, see `client/default.conf`), PostgreSQL 15.
- **Planned later:** Redis. Not set up yet; don't add it unless asked.

## Repo Layout
- `client/`: React SPA (`src/main.jsx`, `src/router.jsx`, `src/App.jsx`). Currently a bare scaffold.
- `server/`: Django project `outdoor_planner_api/` with apps `user_app`, `trip_app`, `activity_app`.
- `app_outline/`: requirements docs and wireframes. `db/`: ERD image.
- `compose.dev.yml`, `compose.prod.yml`, and `Dockerfile.dev` / `Dockerfile.prod` in `client/` and `server/`.
- `.claude/agents/`: `back_end_agent`, `front_end_agent`.

## Commands
- Dev stack: `docker compose -f compose.dev.yml up --build` (db on host port 5433, backend on 8000, frontend/nginx on 80).
- Prod stack: `docker compose -f compose.prod.yml up --build` (prod frontend copies the prebuilt `client/dist`; run `npm run build` first).
- Frontend (in `client/`): `npm run dev`, `npm run build`, `npm run watcher` (`vite build --watch`), `npm run lint` (oxlint).
- Backend: run `python manage.py ...` inside the backend container. `start_server_dev.sh` runs collectstatic, makemigrations, migrate, then gunicorn with `--reload`; the prod script runs migrate then gunicorn.
- Config comes from `server/.env` (POSTGRES_DB/USER/PASSWORD, SECRET_KEY, DEBUG, ALLOWED_HOSTS). It is gitignored. Never commit it, and see `server/.env.example`.

## Data Model (from the ERD)
```
Users (id uuid, email, password)
  └─< Trips (id uuid, user -> Users, name, location, date)
        └─< Activities (id uuid, trip -> Trips, name, equipment)
```
- **Planned additions** (shown in wireframes, not yet in the ERD): `Trip.description` and `Activity.description`. Ask before adding any other fields.
- **Current code state:** the custom user model `user_app.Adventurer` (email login, `AUTH_USER_MODEL`) exists. `Trip` and `Activity` models are empty stubs. UUID primary keys are specified by the ERD but not yet implemented.

## Auth and Permissions
- Email + password, DRF `TokenAuthentication`. Default permission is `IsAuthenticated`.
- Register and login are public (`AllowAny`, no authentication classes). Everything else needs a token.
- Users have CRUD only on their **own** trips and activities. Always scope querysets to `request.user` (and via the trip's owner for activities).

## API Conventions
- Prefix: `/api/v1/`. Auth endpoints at `/api/v1/auth/`: `register/`, `login/`, `logout/`, `me/`.
- Trips, activities, and search (places, weather) endpoints will also live under `/api/v1/`.
- The frontend talks to the API only through axios, using same-origin `/api/` (nginx proxies it).
- Each Django app keeps its own `models.py`, `serializers.py`, `views.py`, `urls.py`; the root `urls.py` includes them.

## Pages and Wireframes
- **NavBar:** Home Page, Search Page, Add a trip page, then the user's email with a Logout button.
- **Login:** email, password, "Start your adventure!" button, link to Register. On success go to Home.
- **Register:** email, password, "Start your adventure!" button, link to Login. On success go to Home.
- **Home:** "Outdoor Planner" title, search link, "Add a trip" button, and a "My Trips" carousel (arrows) of trip cards showing date, name, location and a "View trip" button.
- **Search:** Weather / Search Places toggle. Weather needs a date and place; Places needs an activity. A results panel displays the output. Options change with the toggle.
- **Trip (create):** name, date, location, description, activities list (Edit/Cancel per activity), "Add Activities", "Create Trip".
- **Trip (update):** "Trip name to Trip Location" header, trip info, description, activities list, "Add and view Activities", "Update Trip", "Cancel Trip".
- **Activity (create/update):** name, description, equipment, plus "Add activity" (create) or "Update Activity" (update), and "Back to trip".
- Create and update are separate pages per the wireframes.

## User Journey (summary)
Log in or register → land on Home → view planned trips → search places for an activity (e.g. kayaking) → search weather for a place and date → create the trip with that info → add activities → view the trip from Home → update it → log out.

## User Stories (summary)
Create, edit, delete, and view trips; a place to view all trips; trip page showing details, activities, location, and date; add activities and equipment; add a location and date; search weather by date, by place, or by place and date; search places for outdoor activities.

## Known Issues / TODOs (observed, not yet fixed)
- `user_app/views.py`: `Me.get` uses `request.user.copy()` and `user.objects`, which will fail. `LogIn` doesn't handle failed authentication (`user` can be `None`) and returns 201.
- `user_app/serializers.py`: `token = serializers.SerializerMethodField` is missing `()`. `password` is exposed and isn't hashed on create (should go through `create_user`).
- `client/Dockerfile.dev` runs `npm run watch`, but the script is named `watcher`.
- `server/Dockerfile.prod` has `COPY requirements.txt` with no destination.
- `CORS_ALLOW_ALL_ORIGINS = True` and `DEBUG` is read as a string from the environment.
- `trip_app` and `activity_app` aren't wired into models or URLs yet. There are no tests. The frontend router has a single route.

## Working Agreements
- Use `back_end_agent` for Django/Python work and `front_end_agent` for React work (it uses Playwright, `frontend-design`, and `taste-skill`, and checks screenshots against the wireframes).
- Follow the existing naming (`user_app`, `trip_app`, `activity_app`, `Adventurer`) and the `/api/v1/` prefix.
- Ask before changing the schema from the ERD or adding unlisted features (trip notes and "mark trip complete" are deliberately out of scope for now).
- Don't change code beyond what's asked, and don't commit `.env` or other secrets.
