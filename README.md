# Finance Dashboard Backend

## Overview

This project is a backend system for a finance dashboard that manages users, financial records, and role-based access control. It provides APIs for handling transactions, generating summary analytics, and enforcing permissions based on user roles.

The goal of this project is to demonstrate backend design, API structuring, data modeling, and access control in a clean and maintainable way.

---

## Features

### User & Role Management

* User registration and login
* Role-based access control (Admin, Analyst, Viewer)
* Admin can manage users and update roles

### Financial Records

* Create, read, update, and delete transactions
* Fields include amount, type (income/expense), category, date, and notes
* Filtering by type and category
* Pagination support

### Dashboard APIs

* Total income
* Total expenses
* Net balance
* Category-wise totals
* Total transaction count

### Access Control

* Middleware-based role authorization
* Protected routes based on user roles

### Validation & Error Handling

* Input validation for required fields
* Proper HTTP status codes
* Error handling for invalid operations

### Data Persistence

* MongoDB database using Mongoose

---

## Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT Authentication

---

## Project Structure

```
finance-dashboard-backend/
│
├── controllers/
├── models/
├── routes/
├── middleware/
├── config/
│
├── app.js
├── server.js
└── .env
```

---

## Setup Instructions

### 1. Clone the repository

```
git clone <your-repo-link>
cd finance-dashboard-backend
```

### 2. Install dependencies

```
npm install
```

### 3. Setup environment variables

Create a `.env` file:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 4. Run the server

```
npm run dev
```

Server will run on:

```
http://localhost:5000
```

---

## API Endpoints

### Authentication

* POST `/api/users/register` → Register a new user
* POST `/api/users/login` → Login and get JWT token

---

### Users (Admin Only)

* GET `/api/users` → Get all users
* PATCH `/api/users/:id/role` → Update user role

---

### Transactions

#### Admin Only

* POST `/api/transactions` → Create transaction
* PUT `/api/transactions/:id` → Update transaction
* DELETE `/api/transactions/:id` → Delete transaction

#### Analyst & Admin

* GET `/api/transactions` → Get all transactions (supports filtering & pagination)

---

### Dashboard

#### Analyst & Admin

* GET `/api/dashboard/summary` → Get dashboard analytics (income, expenses, balance, etc.)

---

### Authorization

* All protected routes require:

  * Header: `Authorization: <JWT Token>`

* Role-based access:

  * **Admin** → Full access
  * **Analyst** → Read + analytics
  * **Viewer** → (restricted / minimal access)

---

## Example Request

### Create Transaction

```
POST /api/transactions
Authorization: <token>
```

Body:

```
{
  "amount": 1000,
  "type": "income",
  "category": "salary",
  "notes": "monthly salary"
}
```

---

## Design Decisions

* Modular architecture with controllers, routes, and middleware
* JWT-based authentication for stateless sessions
* Role-based middleware for access control
* MongoDB for flexible schema design

---

## Limitations & Improvements

* Date-based filtering can be added
* Monthly/weekly trends can be implemented
* Advanced validation using Joi/Zod can be included

---

## Conclusion

This project focuses on building a clean and maintainable backend system with proper structure, business logic, and access control. It demonstrates how a real-world finance backend can be designed efficiently.

---
