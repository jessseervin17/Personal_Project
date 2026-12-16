# NavBar

## Purpose
- The top navigation: Home, Search, Add a Trip, then the user's email with a Logout button beneath it (matching the wireframe).
- Collapses into a hamburger menu below the `lg` breakpoint.

## Imports
- React `useState`.
- react-bootstrap: `Button`, `Container`, `Nav`, `Navbar`.
- react-router: `Link`, `NavLink`, and `useNavigate`.
- `userLogOut` from `../../utilities`; `ToastContainer` from `react-toastify`; `App.css`.
- Quirks: `useNavigate` is imported but unused (its only use is in commented-out code); `// import React` is commented out; `Link` is used for the brand.

## Props
- `user` (string or null): the logged-in email, shown in the menu.
- `setUser` (function): App's state setter, called after logout.

## State
- `const [expanded, setExpanded] = useState(false)`: whether the mobile menu is open. Controlling it lets the menu close after a link is chosen.
- `close = () => setExpanded(false)`.

## Handlers
### Logout `onClick`
- `async () => setUser(await userLogOut())`.
- `userLogOut` calls the logout API and returns `null` on success; the `await` must happen inside the `setUser(...)` call so the setter receives the resolved value, not a Promise.
- Setting `user` to null makes App's `useEffect` (which depends on `user`) navigate to `/login`, and App stops rendering the NavBar.
### Commented-out `loggingOut`
- An earlier version that awaited then called `navigate('/login')`. Not used now.

## JSX structure
### Fragment wrapper
- `<>` holds the `Navbar` and a `<ToastContainer />` (shows `toast()` messages such as the logout failure message).
### `<Navbar expand="lg" expanded={expanded} onToggle={setExpanded}>`
- `expand="lg"` is required for collapsing to work. `expanded` + `onToggle` make it a controlled component.
### `Navbar.Brand as={Link} to="/home" className="d-lg-none"`
- Brand link visible only on small screens (the wireframe has no brand). `onClick={close}`.
### `Navbar.Toggle` and `Navbar.Collapse id="op-main-nav"`
- `aria-controls` links the button to the collapsing region; `aria-label` names the icon-only button.
### `Nav as="ul" role="list"` with `<li>` items
- `as="ul"` gives valid list markup; `role="list"` keeps list semantics because CSS list-style resets can drop them in some browsers.
- `Nav.Link as={NavLink} to="/home"`: NavLink adds an `active` class on the current route, which Bootstrap and App.css style. Each link calls `close`.
### User block `op-navbar__user`
- `<span class="op-navbar__email" title={user}>` and the Logout `Button variant="outline-primary" size="sm"`.

## Styling (App.css)
- `.op-navbar`, `__brand`, `__links`, `__user`, `__email`, `.nav-link` and `.nav-link.active` (yellow underline), toggler overrides.

## Used by
- `App.jsx`: `navComp = user ? <NavBar user={user} setUser={setUser}/> : null`, so it is hidden on login and register.
- Index: `export { default } from './NavBar'`.

## Key points
- Controlled `expanded` state is what lets links close the menu.
- `NavLink` (not `Link`) is for links that need an active style.
- `await` placement inside `setUser(...)` matters; otherwise a Promise is stored in state.
- `ToastContainer` is mounted here, so toasts only appear while the NavBar is rendered (not on login).
- Lint: `useNavigate` unused-import warning.
