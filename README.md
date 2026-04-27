# The News Deck — MERN Stack News Application

## Overview

The News Deck is a full-stack web application built using the MERN stack. It allows users to view real-time news headlines and can also save articles anytime and anywhere.

The application integrates a news API to fetch the latest headlines and provides user authentication and database storage for saved articles.

## Key Features

* User Authentication (Signup & Login)
* Live News Fetching using external API
* Refresh News with timestamp
* Save Articles to MongoDB
* View Saved Articles (Saved Stories)
* Delete Saved Articles
* Prevent Duplicate Saves
* Article headlines along with their imaged
* Clean and responsive UI

---

## Tech Stack

**Frontend:**

* React.js
* Axios
* CSS

**Backend:**

* Node.js
* Express.js

**Database:**

* MongoDB (Mongoose)

**External API:**

* News API

---

## System Architecture

Frontend (React) → Backend (Node/Express) → MongoDB
↓
News API

---

##  Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/your-username/news-mern.git
cd news-mern
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside `backend`:

```env
MONGO_URI=your_mongodb_connection_string
API_KEY=98a0bc92adc44d5993723f4ab14d7f83
```

Run backend:

```bash
node server.js
```

---

### 3. Frontend Setup

```bash
cd frontend
npm install
npm start
```

---

## API Endpoints

### Authentication

* `POST /api/auth/signup`
* `POST /api/auth/login`

### Articles

* `POST /api/articles/save`
* `GET /api/articles/:userId`
* `DELETE /api/articles/:id`

### News

* `GET /api/news`

---

##  Frontend

* Login Page
![Login Page](screenshots/updated-login.png)
* Signup Page
![Signup Page](screenshots/updated-signup.png)
![After SignUp](screenshots/after_signup.png)
* News Dashboard
![Home Page](screenshots/home-page.png)
* Refresh page to latest news
![Refresh news](screenshots/refresh-news.png)
* Saved Articles Page
![Saved Stories](screenshots/saved-stories.png)
* Duplicate article saving restriction
![Duplicate save](screenshots/duplicate-saving.png)
* Delete Feature
![Delete story Stories](screenshots/saved-stories.png)

---
##  Backend

The backend is built using Node.js and Express.js. It handles user authentication, API requests, and communication with the database.

Key functionalities:
- User signup and login
- Fetching news from external API
- Saving and retrieving articles
- Deleting saved articles

## Database

MongoDB is used as the database to store user information and saved articles.

Each user information includes:
- email id
- hashed password

Each article includes:
- title
- description
- url
- image (urlToImage)
- userId

Duplicate articles are prevented using a unique index on (url, userId).

## Challenges Faced

* MongoDB connection issues
* Handling duplicate article saves
* Designing responsive UI

---

## Solutions

* Used `.env` for secure configuration
* Implemented unique index to prevent duplicates
* Improved UI with modern CSS styling

---

## Future Enhancements

* Search functionality
* Category filters (Sports, Tech, etc.)
* Real-time updates

---

##  Conclusion

This project demonstrates a full-stack MERN application with API integration, user authentication, and database operations. It provides a simple and efficient way for users to stay updated with current news while managing their own saved content.

---

## Author

Vidhi Patel

---

## GitHub Repository

https://github.com/vidhi-16/News-mern.git

---
