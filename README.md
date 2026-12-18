# binge_Watch

A prototype movie browsing and authentication web application ("BingeWatch") featuring a Node.js, Express, and MySQL backend (`backened/`) alongside static HTML/JavaScript pages and React component drafts (`frontened/`).

## Current State

- **Backend (`backened/`):** Implemented with Express 5, `mysql2`, `bcrypt`, and `jsonwebtoken`. Exposes `POST /signup`, `POST /login`, and `GET /movies` on port `3000`. Note: `verifyToken` middleware is defined in `backened/server.js` but not attached to any route, and no `/profile` route is implemented.
- **Frontend (`frontened/`):**
  - Static HTML/JS pages (`frontened/src/login.html`, `signup.html`, `movie.html` and their scripts) communicate with `http://localhost:3000` and the TMDB API.
  - React JSX files (`frontened/app.js`, `frontened/src/Home.jsx`, `frontened/src/components/home.jsx`, `frontened/src/index.html`, `frontened/src/index.js`) are present as drafts, but no bundler (such as Vite or Webpack) or dev/build scripts are configured in `frontened/package.json` or `frontened/src/package.json`, and several relative links/imports reference missing targets (such as `home.html` and `./components/Home`).

## Tech Stack

- **Backend:** Node.js (CommonJS), Express `^5.2.1`, `mysql2`, `bcrypt`, `jsonwebtoken`, `cors`
- **Database:** MySQL (`netflix_clone` schema in `backened/schema.sql`)
- **Frontend:** Vanilla HTML/CSS/JavaScript, React 19 (unbundled JSX components), TMDB v3 API

## Project Structure

```text
binge_Watch/
├── README.md
├── backened/
│   ├── db.js
│   ├── package-lock.json
│   ├── package.json
│   ├── schema.sql
│   └── server.js
└── frontened/
    ├── app.js
    ├── package-lock.json
    ├── package.json
    └── src/
        ├── Home.jsx
        ├── home.js
        ├── index.html
        ├── index.js
        ├── login.html
        ├── login.js
        ├── movie.html
        ├── movie.js
        ├── package.json
        ├── signup.html
        ├── signup.js
        ├── style.css
        └── components/
            ├── Home.css
            └── home.jsx
```

## API Endpoints

Base URL: `http://localhost:3000`

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/signup` | Registers a user (`username`, `email`, `password`) in MySQL |
| `POST` | `/login` | Authenticates user by `email` and `password`, returns JWT (`token`) |
| `GET` | `/movies` | Returns a sample JSON array of movies |

## Database Schema (`backened/schema.sql`)

Creates database `netflix_clone` and table `users`:
- `id` (`INT AUTO_INCREMENT PRIMARY KEY`)
- `username` (`VARCHAR(100)`)
- `email` (`VARCHAR(150) UNIQUE`)
- `password` (`VARCHAR(255)`)
- `created_at` (`TIMESTAMP DEFAULT CURRENT_TIMESTAMP`)

## Setup and Run

### Prerequisites

- Node.js and npm
- MySQL Server running on `localhost`

### 1. Initialize the Database

Run the SQL script in `backened/schema.sql` against your local MySQL server to create the `netflix_clone` database and `users` table.

Update `backened/db.js` to match your local MySQL username and password before starting the server (credentials and secrets are currently configured directly in `backened/db.js` and `backened/server.js` rather than via `.env`).

### 2. Start the Backend

```bash
cd backened
npm install
npm start
```

The backend listens on `http://localhost:3000`.

### 3. Open the Static Frontend Pages

Serve `frontened/src/` with any static HTTP server (or open `frontened/src/signup.html` / `frontened/src/login.html` in a browser) while the backend is running on port `3000`.
