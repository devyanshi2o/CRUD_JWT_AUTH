# CRUD JWT Auth

A secure backend REST API project built using Node.js, Express.js, MongoDB, and JWT Authentication. This project demonstrates CRUD operations with user authentication and authorization using JSON Web Tokens (JWT).

## Features

* User Registration and Login
* JWT-based Authentication
* Protected Routes
* CRUD Operations
* Password Hashing using bcrypt
* MongoDB Database Integration
* Express.js REST APIs

## Technologies Used

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT (JSON Web Token)
* bcryptjs
* dotenv
* Postman

## Project Structure

```bash
crud_jwt_auth/
│
├── routes/
├── models/
├── middleware/
├── controllers/
├── config/
├── .env
├── server.js
├── package.json
└── README.md
```

## Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/crud_jwt_auth.git
```

2. Navigate to the project folder:

```bash
cd crud_jwt_auth
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

5. Start the server:

```bash
npm start
```

## API Endpoints

### Authentication Routes

| Method | Endpoint  | Description                   |
| ------ | --------- | ----------------------------- |
| POST   | /register | Register a new user           |
| POST   | /login    | Login user and generate token |

### CRUD Routes

| Method | Endpoint   | Description     |
| ------ | ---------- | --------------- |
| GET    | /items     | Get all items   |
| GET    | /items/:id | Get item by ID  |
| POST   | /items     | Create new item |
| PUT    | /items/:id | Update item     |
| DELETE | /items/:id | Delete item     |

## Authentication

Protected routes require JWT token in headers:

```bash
Authorization: Bearer your_token_here
```

## Testing

Use Postman or Thunder Client to test API endpoints.

## Learning Outcomes

* Understanding JWT Authentication
* Building REST APIs with Express.js
* Performing CRUD operations
* MongoDB integration with Mongoose
* Securing backend routes

## Author

Developed as a backend practice project for learning authentication and CRUD operations using Node.js and Express.js.
