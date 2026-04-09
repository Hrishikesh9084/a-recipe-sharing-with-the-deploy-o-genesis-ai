# Recipe Sharing Platform

This is a full-stack recipe sharing platform built with Next.js and Express.js.

## Features

- View a list of recipes
- Search for recipes by title or description
- View detailed recipe information
- Rate recipes

## Tech Stack

- **Frontend**: Next.js (React), Tailwind CSS
- **Backend**: Express.js, Node.js
- **Database**: In-memory JSON (for demonstration)

## Prerequisites

- Node.js (v18 or later)
- npm or yarn

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd recipe-sharing-platform
```

### 2. Install dependencies

This command will install dependencies for both the root, server, and client projects.

```bash
npm install
```

### 3. Run the application

This command will start both the backend and frontend servers concurrently in development mode.

```bash
npm run dev
```

- The backend server will be running on `http://localhost:3001`
- The frontend application will be available at `http://localhost:3000`

## API Endpoints

The backend exposes the following REST API endpoints:

- `GET /api/health`: Checks the health of the server.
- `GET /api/recipes`: Fetches all recipes. Supports a search query parameter `q` (e.g., `/api/recipes?q=chicken`).
- `GET /api/recipes/:id`: Fetches a single recipe by its ID.
- `POST /api/recipes/:id/rate`: Submits a rating for a recipe. Expects a JSON body: `{ "rating": 5 }`.