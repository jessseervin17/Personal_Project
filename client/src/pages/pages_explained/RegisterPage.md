# RegisterPage

## Purpose and route
- Route: `/register` (child of the App route; the navbar is hidden because no user is set yet).
- Shows the Register form and creates an account through the register endpoint.
- User journey: first screen for a new user; success goes to `/home`.

## Imports
- `AuthForm` from `../components/AuthForm`.
- `ToastContainer` from `react-toastify`.
- `useNavigate`, `useOutletContext` from `react-router`.
- `userAuth` from `../utilities`.
- Commented-out `import React`.

## Hooks
- `useNavigate()`: for redirecting to `/home` after success.
- `useOutletContext()`: App's `{user, setUser, verified, setVerified}`. It needs the page to be nested under App's `<Outlet>`.

## Handler: `handleSubmit(event, url)`
- Same as [LoginPage](./LoginPage.md), with the register endpoint.
- `event.preventDefault()`; read email from `event.target[0].value` and password from `event.target[1].value`.
- `userAuth(email, password, url)` posts to `auth/register/`. The server replies 201 with `email` and `token`; `userAuth` stores the token in `localStorage` and sets the axios `Authorization: Token ...` header.
- On a truthy response: `setVerified(true)`, `setUser(response)`, `navigate("/home")`. Semicolons are omitted on those lines in this file, unlike LoginPage.

## JSX structure
- A fragment with `<AuthForm ... />` and `<ToastContainer />`.
- Props: `title="Register"`, `passwordAutoComplete="new-password"` (tells password managers to offer a new password), `emailHint`, `switchText`, `switchLinkText="Login here!"`, `switchTo="/login"`, and `onSubmit`.

## Quirks (noted, not changed)
- Lint warnings: unused `user` and `verified`, self-assign, unused `url` parameter.
- The same unusual default-argument `onSubmit` pattern as LoginPage.
- The two pages duplicate nearly all code; only the URL and AuthForm props differ.

## Key points
- A failed registration shows the toast text from `utilities.jsx`, which reads like a login message ("No account with these credentials, try registering!"). That is shared by both pages.
- App's redirect effect also sends a logged-in user away from `/register`.
- Shared logic could later be extracted into one helper or hook.
- The register endpoint returns the token in the response, which is why no second call is needed.
