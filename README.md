# MyanEstate 🏡

MyanEstate is a full-stack real estate web application that allows users to explore properties, create property listings, save their favorite properties, and communicate with property owners through real-time chat.

## ✨ Features

- User registration and login
- Secure authentication with JWT and bcrypt
- Create, direct message and delete property listings
- Search and filter properties
- View detailed property information
- Upload property images using Cloudinary
- Save and unsave favorite properties
- User profile management
- Real-time messaging between users
- Chat notification system
- Interactive maps using React Leaflet
- Rich text property descriptions
- Responsive user interface

## 🛠️ Tech Stack

### Frontend

- React
- JavaScript (ES6+)
- React Router DOM
- SCSS
- Axios
- Zustand
- React Leaflet
- React Quill
- Socket.IO Client

### Backend API

- Node.js
- Express.js
- Prisma ORM
- MongoDB
- JWT Authentication
- bcrypt
- Cloudinary

### Real-time Socket Server

- Node.js
- Socket.IO

### Tools & Deployment

- Vite
- Git & GitHub
- Vercel
- Render

## 📁 Project Structure

```text
realestate-app/
├── api/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── prisma/
│   ├── lib/
│   └── ...
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── lib/
│   │   ├── routes/
│   │   └── ...
│   └── ...
│
├── socket/
│   ├── index.js
│   ├── package.json
│   └── ...
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB database

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd realestate-app
```

### 2. Install dependencies

Backend API:

```bash
cd api
npm install
```

Frontend:

```bash
cd ../client
npm install
```

Socket Server:

```bash
cd ../socket
npm install
```

### 3. Environment Variables

Create the required `.env` files for the API, Client, and Socket Server.

Configure the following environment variables according to your setup:

**API (.env)**

```env
DATABASE_URL=your_mongodb_connection_string
JWT_SECRET_KEY=your_jwt_secret
CLIENT_URL=http://localhost:5173
```

**Client (.env)**

```env
VITE_API_URL=http://localhost:8800
```

**Socket (.env)**

Configure the socket server URL and required environment variables according to your socket server configuration.

Never commit real credentials or `.env` files to GitHub.

### 4. Run the Application

Start the Backend API:

```bash
cd api
npm run dev
```

Start the Frontend in a new terminal:

```bash
cd client
npm run dev
```

Start the Socket Server in another terminal:

```bash
cd socket
npm run dev
```

Open the application at:

http://localhost:5173

## 🌐 Application Architecture

MyanEstate consists of three separate applications:

- **Client:** React frontend responsible for the user interface and interactions.
- **API:** Express backend responsible for authentication, property management, database operations, and API endpoints.
- **Socket:** Socket.IO server responsible for real-time communication and chat notifications.

## 👨‍💻 Author

Developed as a full-stack web development project.
