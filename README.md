# MERN Project

A full-stack MERN application built using MongoDB, Express.js, React.js, and Node.js.

## Project Structure

```text
MERN-Project/
├── client/       # React frontend (Vite)
├── server/       # Node.js + Express backend
├── .gitignore
├── package.json
└── README.md
```

## Technologies Used

- React.js
- Vite
- Node.js
- Express.js
- JavaScript
- Concurrently

## Prerequisites

- Node.js
- npm
- Git

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd MERN-Project
```

Install root dependencies:

```bash
npm install
```

Install frontend dependencies:

```bash
cd client
npm install
cd ..
```

Install backend dependencies:

```bash
cd server
npm install
cd ..
```

## Environment Variables

Create a `.env` file inside the server folder:

```env
PORT=5000
```

## Run the Project

From the root directory:

```bash
npm run dev
```

Frontend: http://localhost:5173

Backend: http://localhost:5000

Backend health check: http://localhost:5000/api/health

## Current Progress

- [x] React frontend initialized
- [x] Express backend initialized
- [x] Concurrent development setup
- [x] Vite proxy configured
- [x] Frontend-backend connection tested
- [x] GitHub repository setup

## Environment Variables

Create a `.env` file inside the server folder.

Copy the configuration from `.env.example`:

PORT=5000

| Variable | Description | Default |
|---|---|---|
| PORT | Port on which the Express server runs | 5000 |

Never commit your actual `.env` file to GitHub.