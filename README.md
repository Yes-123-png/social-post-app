<<<<<<< HEAD
# 3W Social – Mini Social Post Application

A React + Express + MongoDB implementation of the 3W Full Stack Internship assignment.

## Features
- Signup and login with email/password (bcrypt password hashing + JWT)
- Create text posts, image-URL posts, or both
- Public feed with newest posts first and 10-post pagination
- Like/unlike posts; usernames of people who liked are stored
- Add comments; commenter usernames are stored
- Responsive CSS UI
- Exactly two MongoDB collections: `users` and `posts`

> Image handling: this starter uses an image URL field. For production file uploads, connect Cloudinary or another image-storage service; do not store uploaded image binaries in MongoDB.

## Run locally

### 1. Requirements
Install Node.js LTS and create a MongoDB Atlas cluster (or use local MongoDB).

### 2. Backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and set:
- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: long random secret
- `CLIENT_URL=http://localhost:5173`

Run:
```bash
npm run dev
```
API runs at `http://localhost:5000`.

### 3. Frontend
Open a second terminal:
```bash
cd frontend
npm install
```
Copy `.env.example` to `.env` (default API URL is already local).
Run:
```bash
npm run dev
```
Open the Vite URL, usually `http://localhost:5173`.

## API endpoints
| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | `/api/auth/signup` | No | Create account |
| POST | `/api/auth/login` | No | Login |
| GET | `/api/posts?page=1&limit=10` | No | Public paginated feed |
| POST | `/api/posts` | Yes | Create post |
| POST | `/api/posts/:id/like` | Yes | Toggle like |
| POST | `/api/posts/:id/comments` | Yes | Add comment |

## Deploy

### MongoDB Atlas
1. Create a cluster and database user.
2. Add the deployment platform IP access as appropriate (for a learning deployment, Atlas's network access settings can be configured for the platform).
3. Copy the driver connection string into Render's `MONGO_URI`.

### Render (backend)
1. Create a new **Web Service** connected to the GitHub repository.
2. Set **Root Directory** to `backend`.
3. Build command: `npm install`
4. Start command: `npm start`
5. Add `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL` environment variables. `CLIENT_URL` should be the deployed frontend origin.

### Vercel (frontend)
1. Import the same GitHub repository as a new Vercel project.
2. Set **Root Directory** to `frontend`.
3. Add `VITE_API_URL=https://YOUR-RENDER-SERVICE.onrender.com/api`.
4. Deploy. If you change environment variables, redeploy.

## Before submission
- Test signup, login, text-only post, image-only post, like/unlike, comments, and pagination.
- Check browser console and Render logs.
- Add screenshots to the README.
- Confirm GitHub repository is public and submit its URL and deployed URLs in the assignment form.
- Never commit `.env` or real secrets.
=======
# social-post-app
>>>>>>> 86b7bb77c48bad2e773f284727165836d17f05af
