# AirDemo — Spring PetClinic

[العربية](README.ar.md) · [Español](README.es.md)

A take on the classic Spring PetClinic sample: a vet clinic app for managing pet owners, their pets, visits, and the clinic's veterinarians. It has a [Spring Boot](https://spring.io/projects/spring-boot) 3 REST backend and a [React](https://react.dev/) 19 + [Vite](https://vite.dev/) frontend.

## Getting started

You need Java 21+, Maven, and Node.js. Run the backend and frontend in two terminals:

```bash
# 1. Backend — REST API on http://localhost:8080
cd backend
mvn spring-boot:run

# 2. Frontend — UI on http://localhost:5173
npm install
npm run dev
```

The Vite dev server proxies `/api` requests to the backend. Data is kept in an in-memory H2 database and seeded from `backend/src/main/resources/data.sql` each time the backend starts, so changes don't persist across restarts.

## Features

- Search owners by last name (a single match opens the owner straight away)
- Add and edit owners, including validation errors shown next to each field
- Add and edit pets, and record visits
- List veterinarians and their specialties

## REST API

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/owners?lastName=` | Find owners whose last name starts with the given text |
| `GET` | `/api/owners/{id}` | Owner with pets and visits |
| `POST` / `PUT` | `/api/owners`, `/api/owners/{id}` | Create / update an owner |
| `GET` | `/api/pettypes` | Available pet types |
| `POST` / `PUT` | `/api/owners/{id}/pets`, `/api/owners/{id}/pets/{petId}` | Add / update a pet |
| `POST` | `/api/owners/{id}/pets/{petId}/visits` | Add a visit |
| `GET` | `/api/vets` | Veterinarians with specialties |

Validation failures return `400` with `{"errors": {"field": "message"}}`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Produce a production build in `dist/` |
| `npm run preview` | Serve the built `dist/` output locally |
| `npm run lint` | Lint the frontend with [Oxlint](https://oxc.rs) |
| `mvn test` (in `backend/`) | Run the backend API tests |

## Project layout

```
backend/                     Spring Boot app (Maven)
  src/main/java/.../owner/   Owner, Pet, PetType, Visit entities + OwnerController
  src/main/java/.../vet/     Vet, Specialty entities + VetController
  src/main/java/.../system/  Error handling (404s, validation errors)
  src/main/resources/        application.properties, seed data
src/main.jsx                 Mounts <App /> inside a router
src/App.jsx                  Layout (navbar) and routes
src/pages/                   One component per screen
src/components/              Shared form field and loading/error status
src/api.js                   Fetch wrapper for the REST API
src/index.css                Design tokens (light/dark) and base styles
src/App.css                  Layout and component styles
```

Styling uses plain CSS with custom properties defined in `src/index.css`. Light and dark themes switch automatically via `prefers-color-scheme`, so prefer the existing tokens (`--text`, `--text-h`, `--muted`, `--bg`, `--surface`, `--border`, `--accent`, `--danger`) over hard-coded colors.
