# User & Task Management API

A backend REST API built with Node.js, Express, and MongoDB for managing users and their tasks. Features robust JWT authentication, pagination, and error handling.

## Requirements

- Node.js
- MongoDB (Running locally or via MongoDB Atlas)

## Getting Started

1. **Clone the repository** (if you haven't already)
2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Create a `.env` file in the root directory (or use the one provided) and ensure it has:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/task-manager
   JWT_SECRET=your_jwt_secret_key_change_me_in_production
   ```

4. **Run the Database**
   Ensure your local MongoDB instance is running, or replace `MONGO_URI` with a remote connection string.

5. **Start the Server**
   ```bash
   # Run in development mode (with nodemon)
   npm run dev

   # Or run in production mode
   npm start
   ```

## API Testing Examples (Postman/cURL)

### 1. Register User
**POST** `/api/auth/register`
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### 2. Login User
**POST** `/api/auth/login`
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
*Note: Copy the `token` from the response to use as a Bearer token in subsequent requests.*

### 3. Create Task
**POST** `/api/tasks`
*Headers: `Authorization: Bearer <Your_Token>`*
```json
{
  "title": "Complete project setup",
  "description": "Initialize Node.js, install dependencies, and build the architecture."
}
```

### 4. Get All Tasks (Paginated)
**GET** `/api/tasks?page=1&limit=10`
*Headers: `Authorization: Bearer <Your_Token>`*

### 5. Update Task
**PUT** `/api/tasks/<task_id>`
*Headers: `Authorization: Bearer <Your_Token>`*
```json
{
  "status": "completed"
}
```

### 6. Delete Task
**DELETE** `/api/tasks/<task_id>`
*Headers: `Authorization: Bearer <Your_Token>`*
