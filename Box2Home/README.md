# Box2HOME Package Management System

A full-stack web application for managing packages, built with React, Node.js, and MongoDB.

## Features

- User authentication (login/signup)
- Package submission form for regular users
- Admin dashboard for package management
- Package status tracking (waiting, in progress, finished)
- Search and filter packages by status and date
- Detailed package information view
- Responsive design with Material-UI

## Prerequisites

- Node.js (v14 or higher)
- MongoDB
- npm or yarn

## Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd box2home
```

2. Install backend dependencies:
```bash
cd server
npm install
```

3. Install frontend dependencies:
```bash
cd ../client
npm install
```

4. Create a `.env` file in the server directory with the following variables:
```
MONGODB_URI=mongodb://localhost:27017/box2home
JWT_SECRET=your_jwt_secret
PORT=5000
```

## Running the Application

1. Start the backend server:
```bash
cd server
npm run dev
```

2. Start the frontend development server:
```bash
cd client
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Usage

1. Register a new account or login with existing credentials
2. Regular users can:
   - Submit new packages
   - View their submitted packages
3. Admin users can:
   - View all packages
   - Update package status
   - Delete packages
   - Search and filter packages
   - View detailed package information

## Technologies Used

- Frontend:
  - React
  - Material-UI
  - Axios
  - React Router
  - Date-fns

- Backend:
  - Node.js
  - Express
  - MongoDB
  - Mongoose
  - JWT Authentication
  - bcryptjs

## License

MIT 