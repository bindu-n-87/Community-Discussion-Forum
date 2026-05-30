# Community Discussion Forum with Real-Time Chat

## Project Overview

This is a full-stack MERN (MongoDB, Express, React, Node.js) application that enables users to create discussions, participate in comment threads, and communicate in real time using Socket.IO. The platform simulates a modern community forum similar to Reddit combined with real-time chat systems like Discord.

The project is designed to demonstrate full-stack development skills, backend API design, authentication systems, database modeling, and real-time communication using WebSockets.

---

## Problem Statement

Most online forums are asynchronous and lack real-time interaction. This project solves that by combining structured discussion threads with real-time chat functionality, allowing users to interact instantly within discussion rooms.

---

## Features

- User registration and login system
- JWT-based authentication and authorization
- Protected routes for authenticated users
- Create, read, and delete discussions
- Comment system for discussions
- Real-time chat using Socket.IO
- Discussion-based chat rooms
- Live message broadcasting
- Responsive frontend UI
- Modular and scalable backend architecture

---

## Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios
- Socket.IO Client

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.IO
- JSON Web Token (JWT)
- bcrypt.js

---

## Architecture

Client (React Frontend)
        |
        |  REST API + Socket Connection
        |
Server (Node + Express Backend)
        |
        |  MongoDB Queries
        |
Database (MongoDB)

---

## Folder Structure

### Client
client/
  src/
    components/
    pages/
    services/
    sockets/
    utils/

### Server
server/
  controllers/
  models/
  routes/
  middleware/
  sockets/
  config/

---

## API Endpoints

### Authentication
POST /api/auth/register
POST /api/auth/login

### Discussions
GET /api/discussions
POST /api/discussions
GET /api/discussions/:id
DELETE /api/discussions/:id

### Comments
GET /api/comments/:id
POST /api/comments/:id

---

## Socket Events

- join_room
- send_message
- receive_message

These events handle real-time communication between users inside discussion rooms.

---

## Installation and Setup

### Prerequisites
- Node.js installed
- MongoDB Atlas or local MongoDB setup

---

### Backend Setup
``` 
cd server
npm install
npm run dev
```
--

### Create a `.env` file inside server:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

### Frontend Setup
```
cd client
npm install
npm run dev
```

Frontend runs on:
http://localhost:5173

Backend runs on:
http://localhost:5000

---

## How the System Works

1. User registers and logs in
2. JWT token is generated and stored in localStorage
3. User accesses protected routes using token authentication
4. User creates or joins discussions
5. Comments are stored in MongoDB
6. Users join Socket.IO rooms based on discussion ID
7. Messages are broadcast in real time to all users in the room
8. Chat messages are optionally stored and rendered dynamically

---

## Learning Outcomes

- Full-stack MERN application development
- REST API design and integration
- Authentication and authorization using JWT
- MongoDB schema design and relationships
- Real-time communication using Socket.IO
- Frontend routing and state management
- Component-based UI architecture

---

## Future Improvements

- User profiles and avatars
- Typing indicators in chat
- Notification system
- Pagination for discussions and comments
- Like/upvote system for discussions
- Deployment using Vercel and Render

---

## Author

Developed as a full-stack portfolio project demonstrating real-world application architecture and real-time system design.

---

## Status

Completed MVP version  
Ready for portfolio, resume, and interview demonstration