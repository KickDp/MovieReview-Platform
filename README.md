# 🎬 Movie Review Platform

A **full-stack movie review application** built with **React (Vite)**, **Node.js/Express**, and **MongoDB**.  
Users can browse movies, read/write reviews, manage their watchlist, and update profiles.  
Admins can add/manage movies.  

---

## 🚀 Features

### 🎥 Movies
- Browse movies with **search & filters** (by title, genre, year, rating).
- View movie details including **cast, director, synopsis, and reviews**.
- Trending & Featured movies on the homepage.

### ⭐ Reviews
- Logged-in users can submit reviews with a **rating (1-5 stars)**.
- Movie average rating is calculated automatically.

### 👤 Users
- User **registration & login** with JWT authentication.
- Update **profile details** (username, email, password).
- Manage personal **watchlist** (add/remove movies).

### 🛠 Admin
- Admin-only access to add new movies.
- Future: Edit/Delete movies for full CRUD.

---

## 🏗 Tech Stack

### Frontend
- [React (Vite)](https://vitejs.dev/)
- React Router
- Axios
- Plain CSS (IMDb/Netflix dark theme)

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- bcrypt for password hashing

---
cd backend
npm install


Create .env file:

MONGO_URI=mongodb://localhost:27017/moviereview
JWT_SECRET=your_jwt_secret
PORT=8000


Start server:

npm start

3. Frontend Setup
cd frontend
npm install
npm run dev


Open: http://localhost:5173

🔐 Authentication

Register a user at /register

Login at /login → Returns JWT & user info

To make a user Admin: update isAdmin: true in MongoDB manually

📸 Screenshots (UI Previews)

Home Page – Featured + Trending movies

Movie Detail Page – Poster, details, reviews

Profile Page – Update profile + review history

Admin Panel – Add new movies

🛠 Future Improvements

Admin movie Edit/Delete functionality

Pagination & backend filtering for large datasets

Upload posters instead of URL

Responsive mobile-first design


## 📂 Project Structure

