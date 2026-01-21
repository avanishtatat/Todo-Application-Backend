const express = require('express')
const path = require('path')
const {open} = require('sqlite')
const sqlite3 = require('sqlite3')
const app = express()
module.exports = app
app.use(express.json())
const dbPath = path.join(__dirname, '/todoApplication.db')
let db = null

const initializeDBAndServer = async () => {
  try {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    })
    app.listen(3000, () => {
      console.log('Server Running At http://localhost/:3000')
    })
  } catch (e) {
    console.log(`DB error ${e.message}`)
    process.exit(1)
  }
}
initializeDBAndServer()

function hasPriorityAndStausProperties(requestQuery) {
  if (requestQuery.priority && requestQuery.status) {
    return true
  }
}

function hasPriorityProperty(requestQuery) {
  return requestQuery.priority ? true : false
}

function hasStatusProperty(requestQuery) {
  return requestQuery.status ? true : false
}

// //First API Get all todos or filtered todos
// app.get('/todos/', async (request, response) => {
//   const {priority, status, search_q = ''} = request.query
//   let getTodosQuery = null
//   switch (true) {
//     case hasPriorityAndStausProperties(request.query):
//       getTodosQuery = `
//                 SELECT *
//                 FROM todo
//                 WHERE status = '${status}' AND priority = '${priority}';
//             `
//       break
//     case hasStatusProperty(request.query):
//       getTodosQuery = `
//                 SELECT *
//                 FROM todo
//                 WHERE status = '${status}';
//             `
//       break
//     case hasPriorityProperty(request.query):
//       getTodosQuery = `
//                 SELECT *
//                 FROM todo
//                 WHERE priority = '${priority}';
//             `
//       break
//     default:
//       getTodosQuery = `
//                 SELECT *
//                 FROM todo
//                 WHERE todo LIKE '%${search_q}%';
//             `
//       break
//   }
//   // console.log(getTodosQuery)

//   const todos = await db.all(getTodosQuery)
//   response.send(todos)
// })

//Second API Get todo
app.get('/todos/:todoId/', async (request, response) => {
  const {todoId} = request.params
  const getTodoQuery = `
    SELECT *
    FROM todo
    WHERE id = ?;
  `
  const todo = await db.get(getTodoQuery, [todoId])
  response.send(todo)
})

//API 3 Create todo
app.post(/todos/, async (request, response) => {
  const todoDetails = request.body
  const {id, todo, priority, status} = todoDetails
  const createTodoQuery = `
    INSERT INTO todo (id,todo,priority,status)
    VALUES (?, ?, ?, ?);
  `
  await db.run(createTodoQuery, [id, todo, priority, status])
  response.send('Todo Successfully Added')
})

//API 4 Update todo details
app.put('/todos/:todoId/', async (request, response) => {
  const {todoId} = request.params
  const updateTodoDetails = request.body
  const {status, priority, todo} = updateTodoDetails
  let updateTodoQuery = null
  if (hasPriorityProperty(request.body)) {
    updateTodoQuery = `
      UPDATE todo
      SET priority = ?
      WHERE id = ?;
    `
    await db.run(updateTodoQuery, [priority, todoId])
    response.send('Priority Updated')
  } else if (hasStatusProperty(request.body)) {
    updateTodoQuery = `
      UPDATE todo
      SET status = ?
      WHERE id = ?;
    `
    await db.run(updateTodoQuery, [status, todoId])
    response.send('Status Updated')
  } else {
    updateTodoQuery = `
      UPDATE todo
      SET todo = ?
      WHERE id = ?;
    `
    await db.run(updateTodoQuery, [todo, todoId])
    response.send('Todo Updated')
  }
})

//API 5 Delete todo
app.delete('/todos/:todoId/', async (request, response) => {
  const {todoId} = request.params
  const deleteTodoQuery = `
    DELETE FROM todo
    WHERE id = ?;
  `
  // console.log(todoId);
  const result = await db.run(deleteTodoQuery, [todoId])
  // console.log(`Delete todo issue ${result}`)
  response.send('Todo Deleted')
})

// Second method - Get all todos or filtered todos
app.get('/todos/', async (req, res) => {
  const {status, priority, search_q} = req.query
  let getTodoQuery = `SELECT * FROM todo`
  const whereCondition = []
  const queryParams = []
  if (status !== undefined) {
    whereCondition.push(`status = ?`)
    queryParams.push(status)
  }

  if (priority !== undefined) {
    whereCondition.push(`priority = ?`)
    queryParams.push(priority)
  }

  if (search_q !== undefined) {
    whereCondition.push(`todo LIKE ?`)
    queryParams.push(`%${search_q}%`)
  }

  if (whereCondition.length > 0) {
    getTodoQuery += ` WHERE ` + whereCondition.join(` AND `)
  }
  getTodoQuery += ` ORDER BY id ASC`

  const dbResponse = await db.all(getTodoQuery, queryParams)
  if (dbResponse === undefined) {
    res.status(401)
    res.send(queryParams.join() + `error`)
  } else {
    res.send(dbResponse)
  }
})
