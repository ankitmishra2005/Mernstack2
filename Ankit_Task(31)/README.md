# Task 31 — Creating a Simple Web Server with Node.js

A multi-route web server using Node.js' built-in `http` module. It serves `/home`, `/about`, and `/contact`, plus a custom 404 page for unknown routes.

## Run
1. Install Node.js 18 or newer.
2. Open this folder in VS Code.
3. Run `npm start`.
4. Visit:
   - http://localhost:3000/home
   - http://localhost:3000/about
   - http://localhost:3000/contact
   - http://localhost:3000/unknown (404 page)

Press Ctrl+C in the terminal to stop the server.

## Structure
- `server.js` — HTTP server and routing logic
- `pages/` — HTML pages for each route and the 404 page
- `public/style.css` — shared responsive styling
- `package.json` — start scripts
