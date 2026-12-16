# AuthForm

## Purpose
- The shared Login and Register screen: brand, title, email and password fields, "Start your adventure!" button and a link to the other page.
- It only renders UI; the page that uses it supplies `onSubmit`.

## Imports
- `Button`, `Form` (react-bootstrap), `Link` (react-router), `App.css`.
- Commented out: `import React`, `import userAuth`. A large old comment block was replaced by a shorter note.

## Props
- `title` (default `'Login'`): the `h1` text.
- `emailHint` (default `''`): helper text under the email field; omitted when empty.
- `switchText`, `switchLinkText` (default `''`): sentence and link text, for example "Don't have an account?" and "Register here!".
- `switchTo` (default `'/login'`): the link target.
- `passwordAutoComplete` (default `'current-password'`): Register passes `'new-password'` so password managers behave correctly.
- `...props` (rest): everything else, notably `onSubmit`, is spread onto `<Form>`.

## State and handlers
- None here. The pages (`LoginPage.jsx`, `RegisterPage.jsx`) own `handleSubmit`.
- Important contract: those handlers read `event.target[0].value` (email) and `event.target[1].value` (password), so the email and password inputs must remain the first two form controls.

## JSX structure
### `<main class="op-auth">`
- Full-height centered area with the contour background.
### `<div class="op-auth__panel">`
- Card with a yellow top border; contains brand `<p>`, `<h1 class="op-auth__title">`, the form, and the switch paragraph.
### `<Form {...props} className="op-auth__form">`
- `{...props}` passes `onSubmit` through. `className` comes after the spread so it is not overwritten.
- Email: `Form.Group controlId="authEmail"` with `Form.Control type="email" autoComplete="email" required`.
- Optional hint: `{emailHint && <Form.Text>...}`; an empty string is falsy, so nothing renders.
- Password: `Form.Control type="password"` with `autoComplete={passwordAutoComplete}`, `required`.
- Submit: `Button type="submit" size="lg" className="w-100"` (Bootstrap full-width utility).
### Switch line
- `{switchText} <Link to={switchTo}>{switchLinkText}</Link>`.

## Styling (App.css)
- `.op-auth`, `__panel`, `__brand`, `__title`, `__form`, `__switch`.

## Used by
- `pages/LoginPage.jsx` and `pages/RegisterPage.jsx`, both now routed as children of App in `router.jsx`.
- Index file: `export { default } from './AuthForm.jsx'` (explicit extension, unlike the others).

## Key points
- Default parameters in the destructuring give every prop a safe fallback.
- `required` adds browser validation; it was not in the original form.
- The rest-props spread is what lets this stay presentational.
- Lint: no warnings from this file.
