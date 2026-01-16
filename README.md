# Lead Management Dashboard (MERN Stack)

A full-stack **Lead Management Dashboard** built using the **MERN Stack** (MongoDB, Express.js, React.js, Node.js).  
This application allows authenticated users to manage leads efficiently with secure JWT-based authentication.

---

## 🚀 Features

- 🔐 User Authentication & Authorization using **JWT**
- 🧑‍💼 Secure Login & Logout System
- 📊 Lead Management (Create, Read, Update, Delete)
- 🗂 Role-based access (if applicable)
- 💾 Client-side authentication using **LocalStorage**
- ⚡ RESTful APIs
- 🎨 Responsive UI built with React
- 🔄 Protected Routes on Frontend & Backend

---

## 🛠 Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios
- Context API (for auth state)
- HTML5, CSS3, JavaScript

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

---

## 🔐 Authentication Flow

1. User logs in using email and password.
2. Backend verifies credentials and generates a **JWT token**.
3. Token is sent to the frontend and stored in **LocalStorage**.
4. Token is attached to every protected API request using headers.
5. Backend middleware verifies JWT before allowing access.
6. On logout, token is removed from LocalStorage.
