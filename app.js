const express = require('express');
const app = express();

const studentsRouter = require('./router/students');
const coursesRouter = require('./router/course');

// Home Route
app.get('/', (req, res) => {
  res.send("Welcome to the Student & Course Portal API!");
});

// Student and Course Routers
app.use('/students', studentsRouter);
app.use('/course', coursesRouter);

// Custom 404 Handler
app.use((req, res) => {
  res.status(404).send("Page not found");
});

app.listen(4000, () => {
  console.log("Server running on port 4000");
});
