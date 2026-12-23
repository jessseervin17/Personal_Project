# User Authentication Flow

## Overview

- **Type:** Django REST Framework `TokenAuthentication` (not JWT, not sessions).
- React saves the token in `localStorage` and sends `Authorization: Token <key>`.
- Register and login are the only endpoints that work without a token.
- **Flow:** register or log in, get a token, use it on every request, delete it on logout.

## Pages and Components

### Shared by every page

- `router.jsx`: maps routes to pages; the root loader `theLoader` runs on first load.
- `App.jsx`: holds `user` and `trips`, and shares them through `<Outlet>` context.
  - Logged out: sends you to `/login`. Logged in: keeps you off `/login` and `/register`.
  - Renders `NavBar` (only when logged in) and `ToastContainer` for messages.
- `utilities.jsx`: the axios instance `api` and every request function.
  - `api` does not throw on a 400 or 401, so each function checks `response.status`.

### Page map (`client/src/pages`)

- **`LoginPage.jsx`** (`/login`)
  - Uses `AuthForm`. Goes to `/home` on success; its form links to `/register`.
- **`RegisterPage.jsx`** (`/register`)
  - Uses `AuthForm`. Goes to `/home` on success; its form links to `/login`.
- **`UpdateInfoPage.jsx`** (`/updateInfo`)
  - Uses Bootstrap `Form` and `Button` directly. Stays on the page after saving.
- **`NavBar`** (component, not a page)
  - Links to `/home`, `/search`, `/trips/new` and `/updateInfo`; holds "Logout".

## How It Works

### Backend files (`server`)

- `outdoor_planner_api/settings.py`: token auth and "logged in only" are the defaults.
- `user_app/urls.py`: `register/`, `login/`, `logout/`, `me/` under `/api/v1/auth/`.
- `user_app/views.py`: `Register`, `LogIn`, `LogOut`, `Me`.
- `user_app/serializers.py`: `AdventurerSerializer` validates and shapes user data.
- `user_app/models.py`: `Adventurer` and `UserManager`.
- Requests reach Django through nginx (`nginx/dev.conf` or `nginx/prod.conf`).

### Register and log in

- Both pages read the two `AuthForm` inputs and call `userAuth(email, password, url)`.
- **Register:** `create_user` hashes the password and creates the user and token (`201`).
- **Log in:** `authenticate` checks the password (`401` if wrong), then gets the token.
- React saves the token, runs `setUser(email)` and navigates to `/home`.

### Stay logged in after a refresh

- `theLoader` calls `userConfirmation()`, which sends the saved token to `GET auth/me/`.
- It then calls `getTrips()`; `App` turns both results into `user` and `trips` state.

### Log out

- `NavBar` calls `userLogOut()`, which sends `POST auth/logout/`.
- The server deletes the token, which signs out every device.
- React removes it, `user` becomes `null`, and `App` redirects to `/login`.

### Update user info

- `UpdateInfoPage` calls `updatePartialUser()`, which sends `PATCH auth/me/`.
- A blank password is not sent; a new one is hashed with `set_password()`.
- On success, `setUser` updates the email in the navbar. The token stays the same.

## Odd Behaviors

Found by reading the code; nothing was run. Most serious first.

### Security

- **Passwords reach the server logs:** `Register` and `Me.patch` print `request.data`.
  - Hashing protects the database, not logs. **Look into:** safe logging.
- **Weak passwords and easy changes:** the password validators are never called.
  - Changing email or password also needs only a token, not the current password.
  - **Look into:** `validate_password` and re-authentication.

### State and errors

- **Trips can be missing or left over after login:** `trips` is loaded by `theLoader`.
  - Moving from `/login` to `/home` does not rerun it; a refresh does.
  - **Look into:** React Router loader revalidation.
- **A failed logout looks successful:** `userLogOut` returns `null` either way.
  - The token stays saved. **Look into:** how to signal failure to a caller.
- **Login errors mislead:** a missing field gives a `500`, and one toast covers all failures.
  - **Look into:** serializer validation and `response.data` on errors.
