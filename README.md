# Task Management System

A full-stack web application developed using Java, Spring Boot, React.js and MySQL. It helps users efficiently manage their daily tasks with secure authentication and task management functionality.

## 🚀 Project Overview

The Task Management System allows users to register, log in and manage their personal tasks through an interactive dashboard.

Users can create, view, update, delete and track tasks based on their status and priority.

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Vite

### Backend
- Java 21
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- JWT Authentication
- Maven
- REST APIs

### Database
- MySQL

### Development Tools
- Eclipse IDE
- Visual Studio Code
- MySQL Workbench
- Postman
- Git and GitHub

## ✨ Key Features

### Authentication
- User registration
- User login and logout
- JWT-based authentication
- Password encryption using BCrypt
- Protected routes

### Task Management
- Create new tasks
- View all personal tasks
- Update task details
- Delete tasks
- Change task status
- Set task priorities
- Manage due dates

### Dashboard
- Interactive dashboard
- Task statistics
- Task status tracking
- Search and filter functionality
- Task progress visualization

## 📂 Project Structure

```text
Task-Management-System/
│
├── task-management-frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   ├── package.json
│   └── vite.config.js
│
├── task-management/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/taskmanagement/
│   │   │   │       ├── controller/
│   │   │   │       ├── dto/
│   │   │   │       ├── entity/
│   │   │   │       ├── repository/
│   │   │   │       ├── security/
│   │   │   │       └── service/
│   │   │   └── resources/
│   │   └── test/
│   ├── pom.xml
│   └── mvnw
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/nikpawar019-sys/Task-Management-System.git
```

```bash
cd Task-Management-System
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd task-management
```

Configure MySQL database and environment variables.

Required environment variables:

```text
DB_URL=jdbc:mysql://localhost:3306/task_management
DB_USERNAME=root
DB_PASSWORD=your_mysql_password
JWT_SECRET=your_secure_jwt_secret
```

Run the Spring Boot application:

```bash
.\mvnw.cmd spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 3. Frontend Setup

Open another terminal:

```bash
cd task-management-frontend
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | User login |
| GET | /tasks | Get user tasks |
| POST | /tasks | Create a task |
| PUT | /tasks/{id} | Update a task |
| DELETE | /tasks/{id} | Delete a task |
| PATCH | /tasks/{id}/status | Update task status |

## 🔐 Security

- JWT-based authentication.
- Password hashing using BCrypt.
- Spring Security configuration.
- Protected API endpoints.
- User-specific task access.

## 📸 Screenshots

Screenshots of the application will be added here.

- Login Page
- Registration Page
- Dashboard
- Task Management Page

## 👨‍💻 Developer

**Nikita Sandip Pawar**

B.Tech – Electrical and Computer Engineering

### Skills Demonstrated
Java | Spring Boot | React.js | JavaScript | MySQL | REST APIs | Spring Security | JWT | Git | GitHub

## 📌 Project Status

Developed as a full-stack development project to demonstrate practical knowledge of frontend development, backend development, database integration and secure authentication.

## ⭐ Support

If you find this project useful, consider giving the repository a star!

## Application Screenshots

### Login Page
![Login Page](screenshots/login.png)

### Registration Page
![Registration Page](screenshots/register.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)