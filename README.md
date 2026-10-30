# ProjectFlow

ProjectFlow is a microservice-based platform for managing academic software projects, tasks, evaluations, and GitHub integrations. It brings together a React frontend, an API gateway, and multiple backend services to support the full project lifecycle from team onboarding to completion and review.

## Overview

The application is designed around a modular architecture where each business domain is handled by a dedicated service:

- Authentication and user access
- Project management
- Task tracking
- Evaluation and review workflows
- GitHub integration
- Notifications
- API gateway routing

## Architecture

```text
projectflow/
├── client/                  # React + Vite frontend
├── gateway/                 # API gateway service
├── services/
│   ├── auth/                # Auth and user service
│   ├── project/             # Project management service
│   ├── task/                # Task and workflow service
│   ├── evaluation/          # Evaluation and scoring service
│   ├── integration/         # GitHub integration service
│   └── notification/        # Email/notification service
├── shared/                  # Shared utilities and middleware
├── docs/                   # SRS, UML, architecture, and API docs
├── scripts/                 # Startup and seed scripts
├── package.json             # Root Node.js project setup
├── docker-compose.yml       # Container orchestration config
├── .gitignore
├── README.md
└── package-lock.json
```

## Features

- User authentication and authorization
- Project creation and management
- Task assignment and tracking
- Evaluation and review workflows
- GitHub API integration for project monitoring
- Notification system for updates and alerts
- Centralized API entry point through the gateway
- Frontend dashboard for project operations

## Tech Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- API Gateway: Express-based routing layer
- Database: MongoDB
- Messaging/async support: amqplib
- HTTP client: Axios
- Security: JWT-based authentication

## Project Structure

### Client
The frontend lives in `client/` and is powered by Vite. It provides the UI for interacting with the platform.

### Gateway
The gateway is the main API entry point and routes requests to the correct service.

### Services
Each domain-specific service runs independently and exposes its own endpoints.

- `services/auth`
- `services/project`
- `services/task`
- `services/evaluation`
- `services/integration`
- `services/notification`

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- MongoDB instance running locally or in Docker

### Install dependencies

```bash
npm install
npm install --prefix client
```

### Start all services

```bash
npm start
```

This starts the microservices and gateway together using the scripts under `scripts/start-all.js`.

### Run the frontend separately

```bash
npm --prefix client run dev
```

The frontend usually runs on:

- http://localhost:3000

### Run individual services

```bash
npm run dev:gateway
npm run dev:auth
npm run dev:project
npm run dev:task
npm run dev:evaluation
npm run dev:integration
npm run dev:notification
```

## API Gateway

The gateway exposes routes such as:

- `/api/auth/*`
- `/api/projects*`
- `/api/criteria*`
- `/api/tasks*`
- `/api/evaluations*`
- `/api/github*`
- `/api/notifications*`

The gateway also performs token validation for protected routes and forwards requests to the appropriate microservice.

## Health Checks

The gateway exposes a health endpoint:

```bash
curl http://localhost:5000/health
```

## Netlify Deployment

This repository is pre-configured with `netlify.toml` and `_redirects` for turnkey deployment on Netlify:

1. **Import Repository**: In your Netlify dashboard, connect your GitHub repository (`Nandinikanaujiya/ProjectFlow`).
2. **Build Settings**: Netlify automatically detects the configuration from `netlify.toml`:
   - **Base directory**: `client`
   - **Build command**: `npm run build`
   - **Publish directory**: `dist` (or `client/dist` if base is repository root)
3. **Client-Side Routing**: Handled automatically via `_redirects` and `netlify.toml` (`/* /index.html 200`).
4. **API Integration**:
   - Netlify hosts the frontend only. The API gateway and Auth, Project, Integration, Task, Evaluation, and Notification services need a separate backend host, with a reachable MongoDB instance.
   - Configure the backend services with `MONGODB_URI`, a private `JWT_SECRET`, and each service's `*_SERVICE_URL` gateway setting. The gateway must be the public API entry point.
   - Set `VITE_API_URL=https://your-backend-api.com/api` in Netlify Site Settings, using the deployed gateway URL.

## Demo Accounts

All test accounts share the default password `password123`:

| Role | Email | Password | Access & Features |
|---|---|---|---|
| **Coordinator** | `coordinator@projectflow.edu` | `password123` | Institution setup, batches, sessions, faculty assignments |
| **Faculty** | `dr.harrison@projectflow.edu` | `password123` | Class teams, GitHub evidence review, rubric scoring |
| **Faculty (Course Instructor)** | `dr.sharma@projectflow.edu` | `password123` | CS543 Web Services instructor, lab submissions |
| **Student (Team Lead)** | `alex.chen@student.edu` | `password123` | Team management, task assignments, GitHub commits |
| **Student** | `priya.patel@student.edu` | `password123` | Team collaboration, milestone deliverables, tasks |
| **Admin** | `admin@projectflow.edu` | `admin123` | System oversight and criteria configuration |

## Documentation & Lab Experiments

Project documentation is organized in the `docs/` directory and includes:

- **Assignment 1**: Software Requirements Specification (SRS) (`docs/ProjectFlow_Assignment_1_SRS.docx`)
- **Assignment 2**: Software Process Model Comparison (`docs/ProjectFlow_Assignment_2_Software_Process_Model_Comparison.docx`)
- **Assignment 3**: Use Case Diagram & System Specifications (`docs/ProjectFlow_Assignment_3_Use_Case_Diagram.png`)
- **Assignment 4**: Data Flow Diagrams (DFD Levels 0, 1, 2) (`docs/ProjectFlow_Assignment_4_DFD.docx`)
- **Assignment 5**: UML Class Diagrams (`docs/projectFlow_UML_submitted.drawio.png`)
- **Assignment 6**: System Sequence Diagrams (`docs/ProjectFlow_Assignment_6_Sequence_Diagrams.docx`)
- **Experiments 5 & 6**: Structural and Dynamic Modeling Report (`docs/ProjectFlow_Experiments_05_06.docx`)
- **Interactive OpenAPI Specification**: `APIs.yml`

## Contributors

- **Nandini Kanaujiya** — Project Lead & Developer
- **Alok Mishra** — Collaborator

## License

This project is open-source under the MIT License.
