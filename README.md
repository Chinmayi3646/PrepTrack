# PrepTrack – Placement Preparation & Job Application Tracker

PrepTrack is a MERN stack web application that helps students organize and track their job applications in one place.

## Features

- Dashboard with application statistics.
- Add, edit and delete job applications.
- Track application statuses:
  - Applied
  - Assessment
  - Interview
  - Selected
  - Rejected
- Store company name, job role, application date, interview date and notes.
- Search applications by company or role.
- Filter applications by status.
- View upcoming interviews.
- Responsive application interface.
- Backend input validation and error handling.
- MongoDB database integration.

## Technology Stack

**Frontend**
- React.js
- Vite
- Axios
- React Router
- CSS

**Backend**
- Node.js
- Express.js
- Mongoose
- MongoDB Atlas
- dotenv
- CORS

## Project Structure

```text
frizza/
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       │   └── layout/
│       ├── services/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── app.js
│   │   └── server.js
│   └── .env
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd frizza
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

### 3. Set up the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check server health |
| GET | `/api/applications` | Fetch all applications |
| GET | `/api/applications/:id` | Fetch one application |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

## Testing

The backend API was tested using PowerShell.

Tested operations:
- Fetch applications.
- Create an application.
- Update an application.
- Delete an application.
- Validate required fields and reject invalid input.

## Code0 AI Development Activities

Code0, an AI-powered VS Code extension, was used as a development assistance tool.

1. **Project Architecture Planning:** Explored the MERN architecture, frontend/backend separation, folder responsibilities and database structure.
2. **Dashboard Component Planning:** Explored dashboard component hierarchy, component responsibilities and parent-to-child data flow.
3. **Code Review and Quality Analysis:** Reviewed the model, controller, routes, API service and React components to identify validation, security, performance and reliability improvements.

AI-generated suggestions were reviewed before deciding whether to apply them.

## Application Screenshots

### Dashboard
![Dashboard](client/public/screenshots/dashboard.png)

### Applications
![Applications](client/public/screenshots/applications.png)

### Add Application
![Add Application](client/public/screenshots/add-application.png)

## Future Improvements

- User authentication and protected routes.
- Individual user application ownership.
- Resume upload and parsing.
- Interview preparation resources.
- Advanced analytics and progress tracking.
- Additional security and performance improvements.

## Known Limitations

The current version of PrepTrack is a functional student project with the following limitations:

1. **No user authentication:** The application does not currently include login or registration functionality.
2. **Single shared application collection:** Applications are not separated by individual user accounts.
3. **No resume upload:** Resume parsing and document storage are not implemented.
4. **Basic analytics:** Dashboard statistics focus on application counts and statuses rather than advanced reporting.
5. **Local development configuration:** The frontend and backend are configured for local development. A production deployment configuration is not included.

## Future Enhancements

- Implement secure user registration and login using JWT.
- Add individual user accounts and application ownership.
- Introduce resume upload and parsing.
- Add interview preparation resources and progress tracking.
- Deploy the frontend and backend to production hosting.
- Improve automated testing and security features.

## Author

Developed as a MERN Stack project for placement preparation and job application management.