# Student Management REST API

Node.js and Express.js CRUD API built for the **CSEC-ASTU Bootcamp (Backend Development)**.

## Setup & Run

```bash
npm install
npm start
```

Server runs at `http://localhost:5000`. Data is stored in memory and resets when the server restarts.

## Endpoints

| Method | Endpoint | Description | Success Code |
| --- | --- | --- | --- |
| GET | `/` | API health check & endpoint list | 200 |
| GET | `/api/students` | List all students (`?department=`, `?year=`, `?search=`) | 200 |
| GET | `/api/students/:id` | Get one student by ID | 200 |
| POST | `/api/students` | Create a new student | 201 |
| PUT | `/api/students/:id` | Replace an existing student | 200 |
| PATCH | `/api/students/:id` | Partially update a student | 200 |
| DELETE | `/api/students/:id` | Delete a student | 200 |

## Error Codes Handled

- `400 Bad Request` — Invalid student ID, missing/invalid fields, invalid `?year=`, or malformed JSON
- `404 Not Found` — Missing student ID or unknown route
- `409 Conflict` — Duplicate student email
- `500 Internal Server Error` — Unexpected server error
