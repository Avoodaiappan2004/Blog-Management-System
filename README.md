
# Blog Management System

A simple full-stack Blog Management Application built using React, Node.js, Express, and MySQL.

## Features

- Create new blogs
- View all blogs
- View blog details
- Edit existing blogs
- Delete blogs
- Upload blog images
- Validate image file type and size
- Store blog information in MySQL

## Technologies Used

### Frontend
- React
- Vite
- React Router

### Backend
- Node.js
- Express.js
- Multer

### Database
- MySQL

## Project Structure

- frontend - React application
- backend - Express REST API
- database - MySQL schema

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Avoodaiappan2004/Blog-Management-System.git
cd RX_Square
```

### 2. Setup the database

- Open MySQL Workbench.
- Execute the SQL file located at `database/blog_management.sql`.

### 3. Setup the backend

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example`.

Configure your MySQL credentials in the `.env` file.

Start the backend:

```bash
node server.js
```

Backend URL:

http://localhost:5000

### 4. Setup the frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/blogs | Get all blogs |
| GET | /api/blogs/:id | Get blog by ID |
| POST | /api/blogs | Create blog |
| PUT | /api/blogs/:id | Update blog |
| DELETE | /api/blogs/:id | Delete blog |

## Database

Database name: blog_management

Table name: blogs

## Author

Blog Management System Project
