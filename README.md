# Movie Watchlist & Review Management System

A full-stack movie management application for organizing a personal watchlist, tracking viewing progress, marking favorites, and reviewing watching statistics.

The frontend is a React application built with Vite, Tailwind CSS, React Router, and Recharts. The backend is a REST API built with Express and stores movie data in a JSON file.

## Features

- Add, edit, view, and delete movies
- Track movies as planned, currently watching, or watched
- Mark movies as favorites
- Search and filter by title, genre, year, status, and rating
- View dashboard and statistics for viewing activity
- Persist all changes in `backend/data/movies.json`
- Responsive navigation and movie management pages

## Tech Stack

### Frontend

- React 19
- Vite 8
- React Router
- Tailwind CSS 4
- Axios
- Recharts
- Lucide React

### Backend

- Node.js
- Express 5
- CORS
- dotenv
- JSON file storage

## Project Structure

```text
movie-watchlist/
├── backend/
│   ├── config/
│   ├── controllers/
│   │   ├── movieController.js
│   │   └── statisticsController.js
│   ├── data/
│   │   └── movies.json
│   ├── middleware/
│   ├── routes/
│   │   ├── movieRoutes.js
│   │   └── statisticsRoutes.js
│   ├── utils/
│   │   └── movieStorage.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Prerequisites

- Node.js 18 or later
- npm
- A terminal such as PowerShell

## Installation

Clone the repository and enter the project directory:

```powershell
git clone https://github.com/shathirs/movie-management.git
cd movie-management
```

Install the backend dependencies:

```powershell
cd backend
npm install
```

Install the frontend dependencies:

```powershell
cd ..\frontend
npm install
```

## Environment Configuration

### Backend

Create the backend environment file:

```powershell
cd backend
Copy-Item .env.example .env
```

The default configuration is:

```env
PORT=5000
```

Change `PORT` if port 5000 is already in use.

### Frontend

Create the frontend environment file:

```powershell
cd ..\frontend
Copy-Item .env.example .env
```

The default configuration is:

```env
VITE_API_URL=http://localhost:5000/api
```

If the backend runs on a different port or host, update `VITE_API_URL` to match.

## Running the Project

Start the backend from the `backend` directory:

```powershell
cd backend
npm run dev
```

The API will be available at `http://localhost:5000`.

In a second terminal, start the frontend from the `frontend` directory:

```powershell
cd frontend
npm run dev
```

Open the URL printed by Vite, normally `http://localhost:5173`.

For a production-style frontend build:

```powershell
cd frontend
npm run build
npm run preview
```

## Available Scripts

### Backend

| Command | Description |
| --- | --- |
| `npm start` | Start the API server |
| `npm run dev` | Start the API with Nodemon for automatic restarts |

### Frontend

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## API Endpoints

### Health

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Check API availability |

### Movies

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/movies` | List and filter movies |
| `GET` | `/api/movies/:id` | Get one movie |
| `POST` | `/api/movies` | Create a movie |
| `PUT` | `/api/movies/:id` | Update a movie |
| `DELETE` | `/api/movies/:id` | Delete a movie |

Movie list filters include `search`, `genre`, `year`, `status`, and `rating`.

Valid movie statuses are:

- `PLANNED`
- `WATCHING`
- `WATCHED`

### Statistics

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/statistics` | Get movie and viewing statistics |

## Data Storage

Movies are stored locally in `backend/data/movies.json`. Movie changes are written safely through `backend/utils/movieStorage.js`, and concurrent write operations are serialized to prevent overlapping updates.

Back up the JSON file or add database integration before deploying to a production environment with multiple server instances.

## Troubleshooting

- **Frontend cannot reach the API:** Confirm the backend is running and `VITE_API_URL` in `frontend/.env` includes `/api`.
- **Port 5000 is unavailable:** Update `PORT` in `backend/.env`, then update `VITE_API_URL` to use the same port.
- **Environment variable changes are not visible:** Restart the frontend and backend development servers after editing `.env` files.
- **A route returns 404:** Confirm the request starts with `/api` and the endpoint is listed above.
