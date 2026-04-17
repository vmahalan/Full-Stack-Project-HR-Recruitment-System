# Recruitment System API

Base URL: `http://localhost:8080`

Authentication:

- All secured endpoints require `Authorization: Bearer <jwt-token>`.
- Swagger UI is available at `/swagger-ui.html`.

## Auth

### `POST /auth/register`

Request body:

```json
{
  "name": "Aisha Khan",
  "email": "aisha@company.com",
  "password": "Password123",
  "role": "HR"
}
```

### `POST /auth/login`

Request body:

```json
{
  "email": "aisha@company.com",
  "password": "Password123"
}
```

Response:

```json
{
  "userId": 1,
  "name": "Aisha Khan",
  "email": "aisha@company.com",
  "role": "HR",
  "token": "jwt-token"
}
```

## Jobs

### `GET /jobs`

- Roles: `HR`, `CANDIDATE`
- Returns all published jobs.

### `GET /jobs/{id}`

- Roles: `HR`, `CANDIDATE`
- Returns one job.

### `POST /jobs`

- Role: `HR`

```json
{
  "title": "Senior Java Developer",
  "description": "Build backend services for enterprise hiring workflows."
}
```

### `PUT /jobs/{id}`

- Role: `HR`
- Updates a job owned by the authenticated HR user.

### `DELETE /jobs/{id}`

- Role: `HR`
- Deletes a job owned by the authenticated HR user.

## Applications

### `POST /applications/jobs/{jobId}`

- Role: `CANDIDATE`
- Content type: `multipart/form-data`
- Field: `resume`

### `GET /applications/me`

- Role: `CANDIDATE`
- Returns the authenticated candidate's applications.

### `GET /applications/jobs/{jobId}`

- Role: `HR`
- Returns applicants for a specific HR-owned job.

### `PATCH /applications/{applicationId}/status`

- Role: `HR`

```json
{
  "status": "SHORTLISTED"
}
```

Allowed values: `PENDING`, `SHORTLISTED`, `REJECTED`

## Interview Slots

### `POST /slots`

- Role: `HR`

```json
{
  "jobId": 1,
  "slotTime": "2026-05-01T10:30:00"
}
```

### `GET /slots/jobs/{jobId}`

- Roles: `HR`, `CANDIDATE`
- Returns all slots for a job, including booking status.

### `GET /slots/hr`

- Role: `HR`
- Returns slots for jobs created by the authenticated HR user.

## Interviews

### `POST /interviews/book`

- Role: `CANDIDATE`
- Only shortlisted applications can be booked.
- Prevents double booking by checking both the application and slot.

```json
{
  "applicationId": 5,
  "slotId": 9
}
```

### `GET /interviews/me`

- Role: `CANDIDATE`
- Returns interviews for the authenticated candidate.

### `GET /interviews/hr`

- Role: `HR`
- Returns scheduled interviews for jobs owned by the authenticated HR user.

## Dashboard

### `GET /dashboard/hr`

- Role: `HR`
- Returns summary counts, recent applications, and upcoming interviews.

### `GET /dashboard/candidate`

- Role: `CANDIDATE`
- Returns application summary and scheduled interviews.

## File Download

### `GET /files/{filename}`

- Roles: `HR`, `CANDIDATE`
- Returns uploaded resume files for authenticated users.

## Notifications

- Application submission emails are sent to the candidate and job owner.
- Interview booking emails are sent to the candidate and job owner.
- Default Docker setup routes email to Mailpit at `http://localhost:8025`.
