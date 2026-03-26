// Import module express
const express = require('express');

// Create an instance 
const app = express();
const users = [];

// Middleware
app.use(express.json());

app.get("/hello", (request, response) => {
    response.send("Hello");
});

app.post("/user", (request, response) => {
    users.push(request.body);
    console.log(users);
    response.send("User added successfully");
});

app.get("/user", (request, response) => {
    response.send(users);
});

app.get("/user/:id", (request, response) => {
    const id = request.params.id;
    const user = users.find((user) => user.id == id);
    response.send(user);
});

app.put("/user/:id", (request, response) => {
    const id = request.params.id;
    const user = users.find((user) => user.id == id);
    user.username = request.body.username;
    user.pwd = request.body.pwd;
    response.send(user);
});

app.listen(3000, () => {
    console.log("My app is running");
});