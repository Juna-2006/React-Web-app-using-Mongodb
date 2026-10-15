# Student Database Management System

A simple student database management website built using React, Node.js, Express.js, and MongoDB.

## Features
- Add new students
- View all student records
- Update student details
- Delete student records
- Add and delete departments
- Link students to departments using `department_id`
- Perform CRUD operations on student and department data

## Technologies Used
- **Frontend:** HTML, React
- **Backend:** Node.js, Express.js
- **Database:** MongoDB

## Database
- Database name: `studentDB`
- Student collection: `junaid_13488`
- Department collection: `departments`

## How to Run

1. Install Node.js and MongoDB.
2. Clone or download this repository.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the backend server:

   ```bash
   node server.js
   ```

5. Open `index.html` in your browser while the backend and MongoDB are running.

The backend runs on port `3000`.

## Purpose
This project demonstrates basic CRUD operations and relationships between student and department records using MongoDB.
