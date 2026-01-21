# Todo Application Backend

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/) 
[![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/) 
[![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)](https://www.sqlite.org/)
[![Postman](https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white)](https://www.postman.com/)

A **RESTful Todo Application Backend** built using **Node.js, Express.js, and SQLite**.  
This project showcases **CRUD operations, API filtering, and backend development best practices**, created as part of my portfolio to demonstrate backend skills to recruiters.

---

## 📌 Project Overview

This backend application provides APIs to manage a **Todo list**, allowing users to:

- Create new todos  
- Retrieve todos with filters (status, priority, search)  
- Update todo status, priority, or text  
- Delete todos  

The project follows REST conventions and uses **CommonJS modules**.

---

## 🗄️ Database Schema

**Database File:** `todoApplication.db`  
**Table Name:** `todo`

| Column   | Type    |
|--------|--------|
| id | INTEGER |
| todo | TEXT |
| priority | TEXT |
| status | TEXT |

### Allowed Values
- **priority:** `HIGH`, `MEDIUM`, `LOW`
- **status:** `TO DO`, `IN PROGRESS`, `DONE`

> ⚠️ Replace spaces with `%20` when passing values in URLs.

---

## ⚙️ Installation

1. Clone the repository:
```bash
git clone https://github.com/avanishtatat/Todo-Application-Backend.git
cd Todo-Application-Backend
```

2. Install dependencies:
``` bash
npm install
```

3. (Optional but Recommended) Install nodemon globally:

```bash
npm install -g nodemon
```

4. ▶️ Running the Server
```bash
# Run using Node
node app.js

# Run using Nodemon (auto-restart on changes)
nodemon app.js
```
Server will start at:
```
http://localhost:3000
```

🔌 API Endpoints
1️⃣ Get Todos
GET /todos/

Query Parameters (Optional)
status
priority
search_q

Examples
```bash
/todos/?status=TO%20DO
/todos/?priority=HIGH
/todos/?priority=HIGH&status=IN%20PROGRESS
/todos/?search_q=Play
```

Sample Response
```json
[
  {
    "id": 1,
    "todo": "Watch Movie",
    "priority": "LOW",
    "status": "TO DO"
  }
]
```

2️⃣ Get Todo by ID
GET /todos/:todoId/

```json
{
  "id": 2,
  "todo": "Learn JavaScript",
  "priority": "HIGH",
  "status": "DONE"
}
```

3️⃣ Create Todo
POST /todos/

```json
{
  "id": 10,
  "todo": "Finalize event theme",
  "priority": "LOW",
  "status": "TO DO"
}
```
Response
```
Todo Successfully Added
```

4️⃣ Update Todo
PUT /todos/:todoId/

Update status

```json
{ "status": "DONE" }
Response: Status Updated
```

Update priority

```json
{ "priority": "HIGH" }
Response: Priority Updated
```

Update todo text

```json
{ "todo": "Some task" }
Response: Todo Updated
```

5️⃣ Delete Todo
DELETE /todos/:todoId/
```json
Todo Deleted
```

🧪 Testing with Postman
You can test all APIs using Postman:

Steps
Open Postman

Create a new request

Select the HTTP method (GET / POST / PUT / DELETE)

Use the base URL:
```
http://localhost:3000
```

Example Postman Request
GET Todos with Status Filter
```
GET http://localhost:3000/todos/?status=TO%20DO
```

POST Create Todo
Select Body → raw → JSON

```json
{
  "id": 5,
  "todo": "Practice Node.js",
  "priority": "MEDIUM",
  "status": "IN PROGRESS"
}
```
Postman is recommended for validating API responses during development.

🛠️ Tech Stack
Backend: Node.js, Express.js
Database: SQLite
Development Tool: nodemon
API Testing: Postman
Module System: CommonJS

📝 Usage Notes
Ensure todoApplication.db exists in the root directory.
Always URL-encode spaces (TO%20DO).
Use nodemon during development for faster feedback.
Designed as a backend portfolio project demonstrating REST APIs and database operations.

🔗 Repository
GitHub Repository:
https://github.com/avanishtatat/Todo-Application-Backend

---
