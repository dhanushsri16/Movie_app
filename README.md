# Movie Explorer

A responsive movie discovery app built with React and Vite. Browse popular films, filter by genre, search TMDB's catalog, and open detail pages with ratings, runtime, credits, and trailers when available.

## Features

- Popular movie discovery and genre filters
- Search by movie title with URL-backed results
- Detail pages with poster/backdrop, synopsis, rating, runtime, director, cast, and YouTube trailer links
- Loading, empty, missing-image, invalid-ID, API, and network error states
- Responsive layouts for phones, tablets, and desktop
- Client-side routes that work with Vercel and Netlify rewrites

## Technologies

React 19, Vite, JavaScript, React Router, CSS, Fetch API, and The Movie Database (TMDB) API.

## Getting Started

Requirements: Node.js 20.19+ or 22.12+ and npm.

```sh
npm install
```

Request a free API key from [TMDB](https://www.themoviedb.org/settings/api). Copy `.env.example` to `.env` (or edit the provided local `.env`) and set the key:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key
```

Restart Vite after changing environment variables. This app calls TMDB directly from the browser, so Vite exposes this value in client code. Use a key intended for browser use and restrict it in TMDB settings where possible; use a server-side proxy if the key must remain private.

## Run and Build

```sh
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

Vite prints the local development URL after `npm run dev` starts.

## Routes and Feature Checks

- `/`: popular movies, hero search, genre selection, loading and API error states.
- `/search?query=Inception`: query-backed results, empty search validation, and no-results state.
- `/movie/27205`: movie detail fields, cast, director, and trailer when TMDB provides them. Try `/movie/not-a-number` to verify invalid-ID handling.
- Select each genre on the homepage to fetch that category. Choose **All** to return to popular movies.
- To check network errors, disconnect from the network or use an invalid API key; restore the key afterwards.
- To check missing posters, open a film whose TMDB record has no poster; the card uses a title placeholder.
- Use the browser responsive toolbar at mobile, tablet, and desktop widths.

## Screenshots

Add screenshots here after running the app, for example `docs/home.png` and `docs/details.png`.

## Deployment

### Vercel

1. Push the repository to GitHub and import it in Vercel.
2. Keep the Vite build command (`npm run build`) and output directory (`dist`).
3. Add `VITE_TMDB_API_KEY` in Project Settings → Environment Variables.
4. Deploy. `vercel.json` rewrites browser routes to the app entry point.

### Netlify

1. Import the GitHub repository into Netlify.
2. Set build command to `npm run build` and publish directory to `dist`.
3. Add `VITE_TMDB_API_KEY` in Site configuration → Environment variables, then deploy.
4. `public/_redirects` enables direct visits and refreshes on React Router routes.

Redeploy after changing an environment variable. Never commit `.env`; it is ignored by Git.

## GitHub Upload

```sh
git init
git add .
git commit -m "Build Movie Explorer"
git branch -M main
git remote add origin https://github.com/your-user/your-repository.git
git push -u origin main
```

Check `git status` before pushing and confirm `.env` is not listed. `.env.example` contains only a placeholder and is safe to commit.

## How It Is Organized

- **Components:** `Navbar`, `SearchBar`, `MovieCard`, `MovieGrid`, `CategoryFilter`, `Loading`, and `ErrorMessage` are reusable UI pieces.
- **Hooks:** `useState` stores page data and UI status; `useEffect` loads data when a route or genre changes. Effects ignore stale responses after unmount.
- **API integration:** `services/movieApi.js` owns TMDB requests, response errors, and image URLs. Components do not construct API requests.
- **State management:** State stays local to the page that uses it, keeping this project understandable without an extra state library.
- **Routing:** React Router handles `/`, `/search?query=...`, and `/movie/:id` without full page reloads.

## Future Enhancements

Watchlists, pagination, language filters, and richer accessibility testing.
