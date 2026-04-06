# Activity Hub Frontend

React + JavaScript frontend for the Student Extracurricular Activities Management Platform.

## Backend connection
This project is already configured for:

- Backend URL: `http://localhost:9091`
- Login: `POST /api/users/login`
- Register: `POST /api/users/register`
- Activities: `GET/POST/DELETE /api/activities`
- Registrations: `GET /api/registrations`, `GET /api/registrations/user/{id}`, `POST /api/registrations`

## How to run

```bash
npm install
npm run dev
```

Then open:

```text
http://localhost:5173
```

## If your backend URL changes
Create a `.env` file in the project root:

```env
VITE_API_BASE_URL=http://localhost:9091
```

## Important backend note
This frontend expects the Spring Boot backend entities and routes discussed earlier:
- `User`
- `Activity`
- `Registration`

If your backend is still using older `Student` code, update backend first.
