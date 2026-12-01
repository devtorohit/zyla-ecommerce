# ZYLA – E-commerce Category Management Module

ZYLA is a full-stack category management module designed for an e-commerce platform. It allows administrators to create, update, delete, and organize product categories through an admin dashboard.

The project focuses on hierarchical category management, secure authentication, role-based access control, and backend performance optimization.

## 🚀 Key Features

### Category Management
- Create, update, and delete product categories.
- Manage hierarchical categories using parent-child relationships.
- Generate nested category trees for structured category navigation.
- Manage categories through an admin dashboard.

### Authentication & Authorization
- User registration and login using JWT authentication.
- Access and refresh token management.
- Automatic access token refresh.
- Protected frontend routes.
- Role-based access control for admin functionality.

### Backend & Performance
- RESTful APIs using Node.js and Express.js.
- MongoDB database integration using Mongoose.
- Redis caching for frequently accessed category data.
- Cache-Aside caching strategy.
- Request coalescing and distributed locking for coordinating cache rebuilds.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, Redux Toolkit, React Router, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, HTTP-only Cookies |
| Caching | Redis |
| Development Tools | Docker, Git, GitHub, Postman |

## 📁 Project Structure

```text
zyla-ecommerce/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### 1. Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB connection (local or MongoDB Atlas)
- Redis (if running the caching functionality)

### 2. Clone the Repository

```bash
git clone https://github.com/devtorohit/zyla-ecommerce.git
```

### 3. Navigate to the Project

```bash
cd zyla-ecommerce
```

### 4. Install Backend Dependencies

```bash
cd backend
npm install
```

### 5. Install Frontend Dependencies

Open another terminal from the project root:

```bash
cd frontend
npm install
```

### 6. Configure Environment Variables

Create a `.env` file inside the backend directory.

Add the environment variables required by your backend configuration.

For example:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

If your application uses separate access-token and refresh-token secrets or Redis configuration, add those variables according to your backend configuration.

**Important:** Never upload your actual `.env` file or secret credentials to GitHub.

### 7. Run the Application

**Start the Backend**

Open a terminal:

```bash
cd backend
npm run dev
```

If your backend uses `npm start` instead, run:

```bash
npm start
```

**Start the Frontend**

Open another terminal:

```bash
cd frontend
npm run dev
```

The frontend and backend will run independently in their respective terminals.

Check your terminal output for the actual local URLs and ports.

## 🔐 Security

- JWT-based authentication.
- Protected API endpoints.
- Role-based authorization.
- HTTP-only cookie-based token handling.
- Environment variables for sensitive configuration.

## 👨‍💻 Developer

**Rohit Kumar**

Full Stack Developer | MERN Stack

- GitHub: https://github.com/devtorohit

---