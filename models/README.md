# 🗳️ Voting Application API

A RESTful backend application built with **Node.js**, **Express.js**, and **MongoDB** that enables secure online voting. The system supports user authentication, candidate management, and vote tracking while ensuring that each registered user can cast only one vote.

---

## 🚀 Features

* Secure user registration and login using Aadhaar number and password
* JWT-based authentication and authorization
* View the list of candidates
* Cast a vote for a candidate (one vote per user)
* Admin-only candidate management

  * Add candidate
  * Update candidate
  * Delete candidate
* Vote count retrieval
* User profile management
* Password update functionality
* MongoDB database integration

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JSON Web Token (JWT)
* bcrypt
* dotenv
* Postman

---

## 📂 Project Structure

```text
Voting-Application/
│── models/
│── routes/
│── middleware/
│── db.js
│── server.js
│── package.json
│── README.md
```

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/Ankmsumit/Online-Voting-System.git
```

Navigate to the project directory:

```bash
cd Online-Voting-System
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
PORT=3000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the server:

```bash
npm start
```

or

```bash
node server.js
```

---

## 📌 API Endpoints

### Authentication

| Method | Endpoint | Description         |
| ------ | -------- | ------------------- |
| POST   | /signup  | Register a new user |
| POST   | /login   | Authenticate user   |

### Candidates

| Method | Endpoint        | Description                 |
| ------ | --------------- | --------------------------- |
| GET    | /candidates     | Retrieve all candidates     |
| POST   | /candidates     | Add a new candidate (Admin) |
| PUT    | /candidates/:id | Update candidate (Admin)    |
| DELETE | /candidates/:id | Delete candidate (Admin)    |

### Voting

| Method | Endpoint               | Description          |
| ------ | ---------------------- | -------------------- |
| POST   | /candidates/vote/:id   | Cast a vote          |
| GET    | /candidates/vote/count | Retrieve vote counts |

### User

| Method | Endpoint                | Description       |
| ------ | ----------------------- | ----------------- |
| GET    | /users/profile          | View user profile |
| PUT    | /users/profile/password | Update password   |

---

## 🔒 Security

* JWT Authentication
* Password Hashing with bcrypt
* Protected API Routes
* One Vote Per User validation
* Role-based authorization for administrators

---

## 🧪 Testing

The API endpoints were tested using **Postman** to verify authentication, voting operations, candidate management, and user profile functionality.

---

## 📈 Future Enhancements

* Election scheduling
* Email verification
* Admin dashboard
* Result analytics
* Swagger API documentation
* Docker support

---

## 👨‍💻 Developer

**Sumit Ankam**

GitHub: https://github.com/Ankmsumit

---

## 📄 License

This project was developed for learning and educational purposes.
