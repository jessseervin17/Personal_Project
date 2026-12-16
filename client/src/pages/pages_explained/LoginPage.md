# LoginPage

## Purpose and route
- Route: `/login` (child of the App route). The navbar is hidden here because App only renders it when `user` is set.
- Shows the Login form and sends the credentials to the login endpoint.
- User journey: first screen for a returning user; success goes to `/home`.

## Imports
- `AuthForm` from `../components/AuthForm`: the markup.
- `ToastContainer` from `react-toastify`: shows `toast()` messages such as a failed login.
- `userAuth` from `../utilities`: posts the credentials.
- `useNavigate`, `useOutletContext` from `react-router`.
- Commented-out `import React`.

## Hooks
### `useNavigate()`
- Returns a function for changing route in code, used after a successful login.
### `useOutletContext()`
- Returns the `context` object App passes to `<Outlet context={{user, setUser, verified, setVerified}}/>`.
- Works only because the page is a child of App in `router.jsx`. When the route sat outside App, this returned null and destructuring crashed.

## Handler: `handleSubmit(event, url)`
- `event.preventDefault()` stops the browser's own form submit/reload.
- `event.target[0].value` and `[1].value`: `event.target` is the form; indexed access gives its controls in order, so the email input must be first and password second (see the note in [AuthForm](../../components/AuthForm/AuthForm.md)).
- `await userAuth(email, password, url)` posts to `auth/login/`; on 200/201 it stores the token and returns the email, otherwise it shows a toast and returns null.
- `.then((response) => ...)`: if truthy, `console.log`, `setVerified(true)`, `setUser(response)`, `navigate("/home")`.

## JSX structure
- A fragment containing `<AuthForm title="Login" ... />` and `<ToastContainer />`.
- Text props: `switchText`, `switchLinkText="Register here!"`, `switchTo="/register"`.
- `onSubmit={(event=event, url="auth/login/")=>handleSubmit(event=event, url="auth/login/")}`: see the quirks below.

## Quirks (noted, not changed)
- Lint warnings: unused `user` and `verified`; self-assign (`event=event`, `url=url`); unused parameter `url` in the arrow.
- The default-argument pattern is not needed: the arrow could simply be `(event) => handleSubmit(event, "auth/login/")`. It works because the event is passed in, and `url` is always set explicitly.
- `await` and `.then` are mixed; either alone is enough.
- `console.log(response)` prints the email.

## Key points
- App's effect also redirects: when `user` becomes truthy on `/login`, it navigates to `/home`.
- `setUser` here is App's state setter, shared via outlet context.
- `ToastContainer` appears in several files; only one needs to be mounted at a time.
- No styling in this file; styles live in AuthForm and App.css.
