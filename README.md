# Task Management System

A beautiful, full-stack task management application built with TypeScript, Node.js, Express, React, and SQLite. This system allows caseworkers to efficiently manage their tasks with a modern glassmorphism UI design and complete CRUD operations.

## 🚀 Quick Start

1. **Install dependencies and start both servers:**

   ```bash
   # Clone and navigate to the project
   git clone <repository-url>
   cd dts

   # Install and start backend (Terminal 1)
   cd backend && npm install && npm run dev

   # Install and start frontend (Terminal 2)
   cd frontend && npm install && npm run dev
   ```

2. **Open your browser:** Visit `http://localhost:3001` to use the application

The backend API will be running on `http://localhost:3000` and the frontend on `http://localhost:3001`.

## Features

### ✨ Beautiful UI

- **Modern Glassmorphism Design** - Stunning glass-effect interface with gradients
- **Responsive Layout** - Works perfectly on desktop, tablet, and mobile
- **Smooth Animations** - Delightful hover effects and transitions
- **Dark Theme** - Easy on the eyes with gradient backgrounds

### 🚀 Backend API

- ✅ Create tasks with title, description, status, and due date
- ✅ Retrieve all tasks with filtering and sorting
- ✅ Retrieve individual tasks by ID
- ✅ Update task properties and status
- ✅ Delete tasks with confirmation
- ✅ Comprehensive input validation and error handling
- ✅ SQLite database with persistent storage
- ✅ RESTful API design principles
- ✅ Full unit test coverage

### 💻 Frontend Application

- ✅ Intuitive task management interface
- ✅ Create, view, update, and delete tasks seamlessly
- ✅ Real-time data synchronization with React Query
- ✅ Advanced form validation with user feedback
- ✅ Task status management (Pending, In Progress, Completed, Cancelled)
- ✅ Due date handling with smart formatting
- ✅ Responsive grid layout for task cards
- ✅ Loading states and error handling

## Tech Stack

### Backend

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **SQLite** - Database
- **Joi** - Validation
- **Jest** - Testing framework
- **UUID** - Unique identifiers

### Frontend

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Query** - Data fetching
- **React Hook Form** - Form handling
- **Tailwind CSS** - Styling
- **Date-fns** - Date utilities

## Project Structure

```
dts/
├── backend/                 # Node.js API server
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   ├── database/        # Database connection and queries
│   │   ├── middleware/      # Validation and error handling
│   │   ├── models/          # TypeScript interfaces
│   │   ├── routes/          # API route definitions
│   │   ├── __tests__/       # Unit tests
│   │   └── index.ts         # Main server file
│   ├── package.json
│   ├── tsconfig.json
│   └── jest.config.js
│
├── frontend/                # React application
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── hooks/           # Custom React hooks
│   │   ├── services/        # API service layer
│   │   ├── types/           # TypeScript interfaces
│   │   ├── App.tsx          # Main application component
│   │   ├── main.tsx         # Application entry point
│   │   └── index.css        # Global styles
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── index.html
│
└── README.md               # This file
```

## 📋 System Requirements

Before installation, ensure your system meets these requirements:

- **Node.js**: Version 18.0 or higher ([Download here](https://nodejs.org/))
- **npm**: Version 8.0 or higher (comes with Node.js)
- **Operating System**: Windows 10+, macOS 10.15+, or Linux
- **Memory**: At least 4GB RAM recommended
- **Storage**: 500MB free space for dependencies

### Verify Installation

```bash
node --version  # Should show v18.0.0 or higher
npm --version   # Should show v8.0.0 or higher
```

## 🛠 Installation & Setup

### Method 1: Quick Development Setup (Recommended)

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd dts
   ```

2. **Start the backend server:** (Terminal 1)

   ```bash
   cd backend
   npm install
   npm run dev
   ```

   ✅ Backend will start on `http://localhost:3000`

3. **Start the frontend server:** (Terminal 2)

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

   ✅ Frontend will start on `http://localhost:3001`

4. **Access the application:**
   Open your browser and visit: `http://localhost:3001`

### Method 2: Production Build

1. **Install and build backend:**

   ```bash
   cd backend
   npm install
   npm run build
   npm start
   ```

2. **Install and build frontend:**
   ```bash
   cd frontend
   npm install
   npm run build
   npm run preview
   ```

## 🔧 Development Commands

### Backend Commands

```bash
cd backend

# Development with auto-reload
npm run dev

# Build TypeScript to JavaScript
npm run build

# Start production server
npm start

# Run tests
npm test

# Run tests in watch mode
npm run test:watch
```

### Frontend Commands

```bash
cd frontend

# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Type checking
npm run type-check

# Linting
npm run lint
```

## 🧪 Running Tests

### Backend Tests

```bash
cd backend

# Run all tests
npm test

# Run tests in watch mode (recommended during development)
npm run test:watch

# Run tests with coverage report
npm run test:coverage
```

The test suite includes:

- ✅ API endpoint testing
- ✅ Database operation testing
- ✅ Validation testing
- ✅ Error handling testing

## 🚨 Troubleshooting

### Common Issues and Solutions

#### Port Already in Use

If you see `EADDRINUSE` error:

```bash
# Kill processes on ports 3000 and 3001
lsof -ti:3000 | xargs kill -9
lsof -ti:3001 | xargs kill -9
```

#### Database Issues

If you encounter database errors:

```bash
cd backend
rm -f database.sqlite  # This will recreate the database on next start
npm run dev
```

#### Node Modules Issues

If you encounter dependency issues:

```bash
# Clean install for backend
cd backend && rm -rf node_modules package-lock.json && npm install

# Clean install for frontend
cd frontend && rm -rf node_modules package-lock.json && npm install
```

#### TypeScript Compilation Errors

```bash
# Backend
cd backend && npm run build

# Frontend
cd frontend && npm run type-check
```

### Getting Help

- Check the browser console for frontend errors
- Check the terminal output for backend errors
- Ensure both servers are running simultaneously
- Verify the API is accessible at `http://localhost:3000/api/tasks`

## 📱 Using the Application

Once running, you can:

1. **View Tasks**: All tasks are displayed in a beautiful card grid
2. **Create Task**: Click the "+" button to open the creation modal
3. **Edit Task**: Click on any task card to edit its details
4. **Delete Task**: Use the delete button on task cards
5. **Filter by Status**: Use status buttons to filter tasks
6. **Responsive Design**: Works on all screen sizes

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation and Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd dts
   ```

2. **Setup Backend**

   ```bash
   cd backend
   npm install
   npm run build
   npm start
   ```

   The API server will start on `http://localhost:3000`

3. **Setup Frontend** (in a new terminal)
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   The React app will start on `http://localhost:3001`

### Development Mode

For development with auto-reload:

**Backend:**

```bash
cd backend
npm run dev
```

**Frontend:**

```bash
cd frontend
npm run dev
```

### Running Tests

**Backend Tests:**

```bash
cd backend
npm test
```

**Watch Mode:**

```bash
cd backend
npm run test:watch
```

## API Documentation

### Base URL

`http://localhost:3000/api`

### Endpoints

#### Tasks

| Method | Endpoint     | Description     | Body                |
| ------ | ------------ | --------------- | ------------------- |
| GET    | `/tasks`     | Get all tasks   | -                   |
| GET    | `/tasks/:id` | Get task by ID  | -                   |
| POST   | `/tasks`     | Create new task | `CreateTaskRequest` |
| PUT    | `/tasks/:id` | Update task     | `UpdateTaskRequest` |
| DELETE | `/tasks/:id` | Delete task     | -                   |

#### Task Object

```typescript
{
  id: string;
  title: string;
  description?: string;
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  dueDate: string; // ISO date string
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}
```

#### Create Task Request

```typescript
{
  title: string; // required, 1-255 characters
  description?: string; // optional, max 1000 characters
  status: TaskStatus; // required
  dueDate: string; // required, ISO date string
}
```

#### Update Task Request

```typescript
{
  title?: string; // optional, 1-255 characters
  description?: string; // optional, max 1000 characters
  status?: TaskStatus; // optional
  dueDate?: string; // optional, ISO date string
}
```

### Error Responses

```typescript
{
  error: string;
  details?: string[];
}
```

## Database Schema

The application uses SQLite with the following schema:

```sql
CREATE TABLE tasks (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL,
  due_date DATETIME NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## Environment Variables

### Backend (.env)

```
PORT=3000
NODE_ENV=development
DATABASE_PATH=./database.sqlite
```

### Frontend

```
VITE_API_URL=http://localhost:3000/api
```

## Development Guidelines

### Code Style

- Use TypeScript for type safety
- Follow ESLint rules
- Use meaningful variable and function names
- Add comments for complex logic

### Error Handling

- All API endpoints include proper error handling
- Frontend displays user-friendly error messages
- Database errors are logged and handled gracefully

### Testing

- Write unit tests for API endpoints
- Test error conditions and edge cases
- Maintain good test coverage

## Deployment

### Backend Deployment

1. Build the project: `npm run build`
2. Set production environment variables
3. Start the server: `npm start`

### Frontend Deployment

1. Build the project: `npm run build`
2. Serve the `dist` folder with a web server

## License

This project is licensed under the MIT License.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## Support

If you encounter any issues or have questions, please create an issue in the repository.
