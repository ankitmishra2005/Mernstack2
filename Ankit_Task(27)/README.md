# Ankit_Task(27) — ReactJS Custom Hooks

A React photo gallery demonstrating a reusable `useFetch` custom hook.

## Features
- Custom hook named `useFetch`.
- Accepts a URL parameter.
- Fetches data with the JavaScript `fetch()` API.
- Returns `data`, `loading`, and `error`.
- Handles failed HTTP responses and network errors.
- Cancels outdated requests with `AbortController`.
- Displays fetched photo records in a responsive grid.
- Shows loading and error states.

## API used
`https://jsonplaceholder.typicode.com/photos?_limit=20`

The photo information is fetched from JSONPlaceholder. The image thumbnails are loaded from Picsum Photos.

## Run locally
1. Install Node.js.
2. Extract the ZIP and open the project folder in VS Code.
3. Open a terminal in the project folder.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the localhost URL shown in the terminal.

## Production build
Run `npm run build`. The optimized site will be generated in the `dist` folder.

An internet connection is required for the API and remote images.
