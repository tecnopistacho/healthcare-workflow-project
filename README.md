# Healthcare workflow project

This project is a learning portfolio project for building a small healthcare workflow application with synthetic data only.

The goal is to practise the foundations of:

- React and TypeScript
- Node.js and TypeScript for the backend
- PostgreSQL
- Docker
- Git and GitHub
- end-to-end testing with Playwright or Cypress

The first version will use Node.js for the backend so that the project can focus on concepts rather than switching between languages. A Java/Spring Boot backend can be added later as a separate learning exercise.

## Project idea

Build a small appointment and patient check-in workflow for a healthcare clinic. The application should help a patient check in and help a healthcare professional see the queue and document the visit.

The application must use fictional data. It must not store real patient information.

## Initial scope

1. A patient can see a fictional appointment and check in.
2. A professional can see the waiting queue.
3. A professional can open an appointment and record a short fictional note.
4. The system records important actions in an audit log.
5. The interface is usable in Finnish and English.

## Learning path

### Step 1: Git and project setup

- Create the GitHub repository.
- Write the first README.
- Create a simple issue list and project board.
- Make small, understandable commits.

### Step 2: React and TypeScript frontend

- Create the page structure.
- Add typed mock data.
- Build reusable components.
- Add form validation and loading/error states.

### Step 3: Backend API

- Create a Node.js API with TypeScript.
- Add endpoints for appointments, check-in and queue status.
- Return clear HTTP status codes.
- Validate incoming data.

### Step 4: PostgreSQL

- Design the first database tables.
- Add migrations or a reproducible schema.
- Connect the API to the database.
- Use only synthetic seed data.

### Step 5: Docker

- Run the application and PostgreSQL locally with Docker Compose.
- Document the commands needed to start the project.

### Step 6: Testing

- Add unit tests for important functions.
- Add API tests for successful and invalid requests.
- Add Playwright or Cypress tests for the main user journey:
  check-in, queue view and visit documentation.

### Step 7: Portfolio polish

- Add screenshots or a short demo.
- Document the architecture and design decisions.
- Add a privacy and security section.
- Explain what would be improved in a production system.

## First architecture sketch

```mermaid
flowchart LR
    User[Patient or professional] --> UI[React + TypeScript UI]
    UI --> API[Node.js + TypeScript API]
    API --> DB[(PostgreSQL)]
    API --> Audit[Audit log]
    UI --> Tests[Playwright or Cypress]
```

## Important safety boundaries

- Use fictional patients, appointments and notes only.
- Do not copy data from OYS, school systems or real clinical work.
- Treat authentication, authorization, audit logging and input validation as core features.
- This is a learning project, not a clinical system.
