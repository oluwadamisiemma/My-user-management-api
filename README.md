# User Management REST API

A backend REST API built with **Node.js**, **Express** and **MySQL**. It handles user registration, login with JWT authentication, and role-based access control (user / admin).

## Features

- User registration with input validation (name, email, 11-digit phone number, password)
- Passwords hashed with **bcrypt**
- Login that returns a **JWT** token (valid for 1 hour)
- Protected routes: users can only view, update or delete their own account
- Admin-only route to list all users
- SQL queries use placeholders to prevent SQL injection
- Proper HTTP status codes (400, 401, 403, 404, 409, 500)

## Tech Stack

- Node.js (ES modules)
- Express 5
- MySQL (`mysql2`)
- `bcrypt`, `jsonwebtoken`, `dotenv`

## Project Structure

```
├── app.js                    # Entry point, starts the server
├── config/
│   └── db.js                 # MySQL connection pool
├── controllers/
│   └── userController.js     # Logic for each user route
├── middleware/
│   └── authMiddleware.js     # JWT check and admin-only check
├── routes/
│   └── userRoutes.js         # User endpoints
├── .env.example              # Environment variables template
└── package.json
```

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/oluwadamisiemma/user-management-api.git
cd user-management-api
npm install
```

### 2. Set up environment variables

Copy `.env.example` to a new file called `.env` and fill in your own values.

### 3. Create the database table

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  phone VARCHAR(11) NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'user'
);
```

### 4. Run the server

```bash
npm start
```

The server runs on `http://localhost:3000`.

## API Endpoints

| Method | Endpoint       | Access          | Description           |
|--------|----------------|-----------------|-----------------------|
| POST   | `/users`       | Public          | Register a new user   |
| POST   | `/users/login` | Public          | Log in, get JWT token |
| GET    | `/users`       | Admin only      | Get all users         |
| GET    | `/users/:id`   | Owner or admin  | Get one user          |
| PUT    | `/users/:id`   | Owner or admin  | Update a user         |
| DELETE | `/users/:id`   | Owner or admin  | Delete a user         |

For protected routes, send the token in the header:

```
Authorization: Bearer <your_token>
```

### Example: Register

```json
POST /users
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "08012345678",
  "password": "mypassword123"
}
```

## Author

**Sosanya Oluwadamisi Emmanuel**

## What I Learned

This was my first backend project. I learnt how to connect Express to MySQL,
hash passwords with bcrypt, and protect routes with JWT so users can only
access their own data.

## Next Steps

- Add products and orders with relationships between tables
- Add validation with zod
- Write tests and deploy the API