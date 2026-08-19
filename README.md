# Employee Management

A simple CRUD employee management app: React (Vite) + React Router + Axios on the
frontend, `json-server` as a mock REST backend.

## Project Flow

```
index.html -> main.jsx -> App.jsx (routing) -> Dashboard.jsx (navbar + <Outlet/>)
                                                     |-- CreateEmp.jsx  ("create-emp")
                                                     |-- ViewAll.jsx    ("viewall")
                                                            |-- ViewSingle.jsx ("view-single-emp/:id")
```

## API Endpoints (json-server on port 4000)

| Action           | Method | URL                              |
|------------------|--------|-----------------------------------|
| Get all employees| GET    | `localhost:4000/employees`         |
| Get one employee | GET    | `localhost:4000/employees/:id`     |
| Create employee  | POST   | `localhost:4000/employees`         |
| Update employee  | PUT/PATCH | `localhost:4000/employees/:id`  |
| Delete employee  | DELETE | `localhost:4000/employees/:id`     |

## Setup

```bash
npm install
```

## Run the backend (json-server)

```bash
npx json-server --watch database/db.json --port=4000
```

Backend runs at `http://localhost:4000`.

## Run the frontend (Vite dev server)

```bash
npm run dev
```

Frontend runs at `http://localhost:5173`.

## Notes

- The "Update" button in `ViewAll.jsx` is currently a placeholder (no handler wired
  up yet) — hook it up to a PUT/PATCH request the same way Delete uses `axios.delete`.
- `CreateEmp.jsx` posts a new employee and redirects to `/viewall` on success.
- `db.json` starts with 3 sample employees.
