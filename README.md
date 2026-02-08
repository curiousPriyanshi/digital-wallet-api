# Digital Wallet & Transaction Management System

A backend-focused digital wallet application that allows users to securely manage wallet balances and perform peer-to-peer money transfers with proper transaction tracking.

The project is built with a clean, modular architecture and focuses on backend business logic, validations, and secure API design.

---

## 🚀 Features

- User registration and login with JWT-based authentication
- Secure password hashing using bcrypt
- Automatic wallet creation on user registration
- Add money to wallet
- Peer-to-peer money transfer with validations:
  - Prevent self-transfer
  - Prevent insufficient balance
  - Validate receiver existence
- Separate debit and credit transaction records
- Transaction history (sent & received)
- Server-side rendered UI using EJS and Bootstrap

---

## 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB & Mongoose
- JWT (Authentication)
- bcrypt (Password hashing)
- EJS (Server-side rendering)
- Bootstrap (UI)
- Vanilla JavaScript

---



---

## 🔐 Authentication Flow

1. User registers with email and password
2. Password is hashed before storing in database
3. On login, JWT token is generated
4. Protected routes use middleware to verify JWT

---

## 💳 Wallet & Transactions Logic

- Each user has a wallet balance stored in the database
- On transfer:
  - Sender balance is debited
  - Receiver balance is credited
  - Two transaction records are created:
    - DEBIT for sender
    - CREDIT for receiver
- Transaction history APIs filter records based on transaction type

---

## ▶️ How to Run Locally

1. Clone the repository
2. Install dependencies:

