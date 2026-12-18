# Placement Preparation Tracker

A full-stack web application designed to help students organize, track, and manage their placement preparation activities. The platform provides centralized placement application management, DSA progress tracking, and an interactive dashboard with application statistics and preparation insights.

## Features

### 1. User Authentication and Authorization
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Role-based access control with Student and Admin roles.
- Protected frontend routes and backend APIs.
- Separate dashboards and navigation for students and administrators.
- New registrations are assigned the Student role by default.

### 2. Placement Application Management
- Add, view, edit, and delete placement applications.
- Track company names, job roles, and application statuses.
- Update application progress across different placement stages.
- Search applications by company name or job role.
- Filter applications by status.

### 3. DSA Preparation Tracker
- Add and manage DSA topics.
- Track the number of problems solved for each topic.
- Set and update individual problem targets.
- Calculate topic-wise preparation progress.
- View overall DSA preparation statistics.

### 4. Student Dashboard and Analytics
- Centralized placement preparation dashboard.
- Total application statistics.
- Application status distribution through interactive charts.
- Application funnel visualization.
- Selection, interview, and rejection rates.
- Overall DSA preparation progress.
- Quick navigation to application management and DSA tracking.

### 5. Admin Dashboard
- Dedicated administrator dashboard.
- View the total number of registered users.
- Display registered user details, including name, email, role, and registration date.
- Access restricted to authenticated administrators.
- Password hashes excluded from user listing API responses.

## Tech Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- React Router
- Axios
- Recharts

### Backend
- Node.js
- Express.js
- RESTful APIs

### Database
- MongoDB Atlas
- Mongoose

### Authentication and Security
- JSON Web Token (JWT)
- bcrypt / bcryptjs
- Role-based authorization
- Protected routes and middleware

### Development Tools
- Visual Studio Code
- Git and GitHub
- Postman

## Project Structure

```text
placement-prep-tracker/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/riddhi9824/placement-prep-tracker.git
```

```bash
cd placement-prep-tracker
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Start the backend server:

```bash
npm run dev
```

The backend runs on port 5000.

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Overview

| Module | Endpoint | Purpose |
|---|---|---|
| Authentication | `/api/auth/register` | User registration |
| Authentication | `/api/auth/login` | User login |
| Applications | `/api/applications` | Manage placement applications |
| DSA Tracker | `/api/dsa` | Manage DSA preparation topics |
| Admin | `/api/admin/users` | Retrieve registered users (Admin only) |

Protected endpoints require JWT authentication. Administrator endpoints additionally require the Admin role.

## Security

- Passwords are hashed before being stored in MongoDB.
- JWT tokens are used for authenticated API requests.
- Student and Admin roles are validated by backend middleware.
- Public registration does not allow users to assign themselves the Admin role.
- Admin-only APIs are protected against unauthorized access.
- Password hashes are excluded from administrator user-list responses.
- Environment variables are excluded from version control.

## Testing

API functionality and authorization were tested using Postman.

The following scenarios were verified:

- Student and Admin login.
- JWT token generation.
- Student access restrictions for admin-only APIs.
- Admin access to protected admin APIs.
- Placement application creation, editing, status updates, filtering, and deletion.
- DSA topic management and progress calculations.
- Student and Admin dashboard access.
- Logout and protected-route redirection.

## Future Scope

- Advanced placement analytics and reporting.
- Additional administrative user-management capabilities.
- Enhanced placement preparation insights.
- Further improvements to the user interface and experience.

---

**Placement Preparation Tracker** — A centralized platform for managing placement applications and tracking technical interview preparation.