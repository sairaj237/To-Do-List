# To-Do List

A full-stack task manager for creating an account, organizing personal tasks, and keeping a to-do list in order. Each signed-in user can create, edit, delete, and reorder their own tasks.

> **Before submitting:** Replace the Code0 activity placeholders with details from your real Code0 sessions, and add your own screenshot/demo link. Do not claim activities you did not perform.

## Features

- Register and sign in with email and password.
- Sign in with Google using Firebase Authentication.
- Create, edit, delete, and reorder tasks.
- Store users and tasks in MongoDB; task APIs are protected by a bearer token.
- Responsive React interface.

## Technologies

- React 18, Vite, Tailwind CSS
- Node.js, Express
- MongoDB, Mongoose
- Firebase Authentication / Firebase Admin for Google sign-in
- JSON Web Tokens (JWT)

## Architecture

```text
frontend/  React app, authentication context, and task UI
backend/   Express API, authentication middleware, routes, and Mongoose models
MongoDB    User and task persistence
Firebase   Google sign-in in the browser and ID-token verification by the API
```

The frontend calls `/api/v1/auth` and `/api/v1/tasks`. In development, Vite proxies `/api` requests to `http://localhost:5000`. The API listens on port `5000` by default.

## Run locally

### Prerequisites

- Node.js and npm
- A MongoDB Atlas database and database user
- A Firebase project with Google sign-in enabled (required for the current backend initialization and Google sign-in)

### 1. Configure the backend

Create `backend/.env` (do not commit it) with your MongoDB Atlas and Firebase Admin service-account values:

```dotenv
MONGO_USER=your_mongodb_username
MONGO_PASS=your_mongodb_password
MONGO_CLUSTER=your_cluster.mongodb.net
MONGO_DB=todo-list

FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_PRIVATE_KEY_ID=your_service_account_private_key_id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nreplace_with_your_key\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=your_service_account_email
FIREBASE_CLIENT_ID=your_service_account_client_id
FIREBASE_CLIENT_CERT_URL=your_service_account_cert_url
```

Use the values from Firebase Project Settings / a service account key. Keep private keys and database credentials out of GitHub. The API builds its MongoDB connection string from the four `MONGO_*` variables above.

### 2. Configure the frontend

Create `frontend/.env.local` with the Firebase web app configuration:

```dotenv
VITE_FIREBASE_API_KEY=your_firebase_web_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
VITE_measure=your_measurement_id
```

For a deployed frontend, set `VITE_API_URL` to the base URL of the deployed API. In local development, the Vite proxy is used instead.

### 3. Install and start

In one terminal:

```bash
cd backend
npm install
npm run dev
```

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). Register or sign in, then create and manage tasks. The API health check is available at `http://localhost:5000/test`.

## API overview

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/v1/auth/register` | Register with email, username, and password |
| `POST` | `/api/v1/auth/signin` | Sign in with email and password |
| `POST` | `/api/v1/auth/google` | Verify Firebase Google sign-in |
| `GET` | `/api/v1/auth/me` | Get the authenticated user's profile |
| `GET` | `/api/v1/tasks` | List the authenticated user's tasks |
| `POST` | `/api/v1/tasks` | Create a task |
| `PUT` | `/api/v1/tasks/:id` | Update a task title |
| `DELETE` | `/api/v1/tasks/:id` | Delete a task |
| `PUT` | `/api/v1/tasks/reorder` | Move a task up or down |

Protected endpoints require `Authorization: Bearer <token>`.

## Testing

There are no automated test scripts currently defined in the package manifests. Verify the main workflow manually: register/sign in, add a task, edit it, reorder it, delete it, and confirm tasks remain private to the signed-in user after refreshing. The frontend also provides `npm run lint` and `npm run build` from `frontend/`.

## Screenshots and demo

Add a screenshot to the repository (for example, `docs/screenshots/task-list.png`) and embed it here:

```md
![To-Do List application](docs/screenshots/task-list.png)
```

**Live demo:** Add your deployed application URL here, or write “Not deployed.”

## Code0 development experience

Install the [Code0 VS Code extension](https://marketplace.visualstudio.com/items?itemName=frigga.code0), then use it while working in this repository. The prompts below are suggestions for documenting genuine Code0-assisted work; record the actual prompt and outcome from your own session.

| Activity | Code0 prompt / assistance | What I independently checked | Outcome |
| --- | --- | --- | --- |
| Understanding the app | Ask Code0 to trace the sign-in and task-list flow across React context, Express routes, and MongoDB models. | Confirmed the file paths and request flow in the source; followed a sign-in and task-list request locally. | _Replace with your actual session and result._ |
| Task UI and API | Ask Code0 to explain how task creation, editing, deletion, and reordering are connected between `frontend/src/Todo.jsx` and `backend/src/routes/tasks.js`. | Exercised each task action in the browser and checked the corresponding API response/database record. | _Replace with your actual session and result._ |
| Authentication and persistence | Ask Code0 to review how bearer-token protection and user-scoped task queries work. | Inspected the auth middleware and verified that API requests use the signed-in user's token. | _Replace with your actual session and result._ |
| Debugging or quality checks | Ask Code0 to help investigate a specific error or interpret the frontend lint/build output. | Reproduced the issue or reran the relevant command and checked the resulting behavior. | _Replace with your actual session and result._ |

Code0 was used as a development assistant; generated suggestions should be reviewed, tested, and understood before being kept in the project.

## Known limitations

- Automated tests are not currently included.
- Google sign-in requires Firebase web and service-account configuration.
- The JWT signing secret is currently hard-coded in `backend/src/routes/auth.js`; replace it with a strong environment variable before using this application in production.
- `compose.yaml` expects local environment files that are not included. The backend currently constructs an Atlas-style MongoDB connection from `MONGO_*` variables, so the Compose MongoDB service is not a ready-to-use local database setup.
