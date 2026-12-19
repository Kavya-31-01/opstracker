## OpsTrack – Issue Tracking and Workflow Management System

## Project Overview
OpsTrack is a full-stack issue tracking and workflow management application developed using the MERN stack. It helps users create, view, update, delete, and track software issues through different workflow statuses.

## Features
- Create new issues with title, description, priority, and assignee.
- View all reported issues.
- Update issue details and workflow status.
- Delete issues.
- Dashboard statistics for total, open, in-progress, and resolved issues.
- Search issues by title.
- Filter issues by status and priority.
- Input validation and error handling.
- MongoDB database integration.
## Application Screenshots

### 1. Dashboard
![OpsTrack Dashboard](screenshots/dashboard.png)

### 2. Create Issue
![Create Issue Form](screenshots/create-issue.png)

### 3. Issue Management
![Issue Management](screenshots/issue-management.png)

## Known Limitations

1. User authentication and role-based access are not implemented.
2. The frontend API URL currently uses localhost for development.
3. Search currently supports issue titles only.

## Technologies Used
- **Frontend:** React, JavaScript, HTML, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **Development Tools:** Visual Studio Code, Git, GitHub, Postman, CodeZero

## Project Structure
```text
opstracker/
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── .gitignore
└── README.md
```

## Application Setup

### 1. Clone the repository
```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd opstracker
```

### 2. Install frontend dependencies
```bash
cd client
npm install
```

### 3. Install backend dependencies
```bash
cd ../server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_value
```

Use your own MongoDB connection string and secret values. Never commit the `.env` file.

### 5. Start the backend
```bash
cd server
npm run dev
```

### 6. Start the frontend

Open another terminal:
```bash
cd client
npm run dev
```

Open the local URL displayed by Vite, usually `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/issues` | Retrieve all issues |
| POST | `/api/issues` | Create an issue |
| PUT | `/api/issues/:id` | Update an issue |
| DELETE | `/api/issues/:id` | Delete an issue |

## Issue Workflow
New issues are assigned the default status **Open**. Their status can be updated to **In Progress** or **Resolved** through the Edit Issue feature.

## Testing
- Tested issue creation, retrieval, updating, and deletion using Postman.
- Tested frontend issue management and dashboard statistics.
- Tested search and status/priority filters.
- Verified successful frontend production build using `npm run build`.
- Verified backend startup and MongoDB connectivity.

## AI-Assisted Development Experience
CodeZero was used for:
1. Exploring the existing MERN project architecture and understanding its frontend, backend, database, and implemented features.
2. Preparing an implementation plan for the Create Issue feature before making changes.
3. **Code Review and Security Analysis**
   - Asked CodeZero to review the completed OpsTrack application.
   - Identified potential issues related to security, validation, error handling, and deployment compatibility.
   - Reviewed the suggested improvements and prioritized areas for future fixes.
   - This was a read-only review; CodeZero did not modify any source files.

AI-assisted suggestions were reviewed against the actual project implementation. Features were implemented and tested during development.

## Future Improvements
- User authentication and role-based access.
- Issue comments and activity history.
- Pagination and advanced search.
- Automated backend and frontend tests.