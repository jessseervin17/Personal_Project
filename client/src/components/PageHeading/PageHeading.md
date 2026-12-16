# PageHeading

## Purpose
- A tiny wrapper that renders a page title with the shared `op-heading` look.
- Exists so every page title shares one class and one place to change the style.

## Imports
- `'../../App.css'`: pulls in the stylesheet so the component works wherever it is rendered.

## Props
- `children` (node): the heading text.
- `as` (string, default `'h1'`): the tag to render. Renamed to `Tag` on destructure, because a JSX tag must start with a capital letter to be treated as a variable (`<Tag>`).
- `className` (string, default `''`): extra classes, for example `op-heading--banner`.

## JSX structure
- One element: `<Tag className={...}>{children}</Tag>`.
- The class string is built with a template literal and `.trim()` so there is no trailing space when `className` is empty.

## Styling (App.css)
- `.op-heading`: display font size and zero margin.
- `.op-heading--banner`: dark spruce banner with contour texture, white centered text.
- `.op-heading--center`: centered text (used directly in HomePage, not through this component).

## Used by
- `pages/SearchPage.jsx`, `components/TripEditor`, `components/ActivityEditor`.
- Exported through `PageHeading/index.js` (`export { default } from './PageHeading'`), so imports can say `'../components/PageHeading'`.

## Key points
- Polymorphic component: the `as` prop picks the tag. Keep one `h1` per page and use `as="h2"` below it.
- Renaming a prop while destructuring (`as: Tag`) is plain JavaScript, not React magic.
- Styling lives only in App.css; this file only picks classes.
- No state, no hooks, no handlers.
