# FRAME — Movie discovery frontend

A responsive, dark editorial-style movie discovery prototype built with plain **HTML, CSS and JavaScript**. No framework or build step is required.

## Run it
Open `index.html` in a browser. For the best local development experience, use the VS Code Live Server extension.

## What has been created

- **Navigation/header:** FRAME branding, Discover and Trending links, watchlist count and profile placeholder.
- **Hero section:** editorial headline, cinematic landscape image, short introduction and Explore Films call-to-action.
- **Movie catalogue:** six sample movie entries with poster, title, year, genre, runtime and rating.
- **Search:** live search across movie titles, directors, genres and descriptions. Keyboard shortcut `Ctrl/⌘ + K`.
- **Genre filters:** All, Drama, Sci-Fi, Thriller, Adventure and Comedy.
- **Sorting:** Popular, Top rated and Newest.
- **Movie details:** click a movie card to open a modal with its synopsis and metadata.
- **Watchlist:** add/remove films and persist the list with browser `localStorage`.
- **Responsive layout:** desktop, tablet and mobile breakpoints.
- **Feedback states:** empty search state and toast notifications.

## Project structure

- `index.html` — page structure and accessible UI elements.
- `styles.css` — visual design system, components, animations and responsive styling.
- `app.js` — sample catalogue and frontend interactions.

## Prototype notes

This is a frontend-only starting point. Movie data is currently hard-coded in `app.js`; poster images are loaded from TMDB image URLs. There is no API integration, authentication, streaming playback, or backend database yet. Replace the sample data with a movie API and connect a backend when those features are ready.
