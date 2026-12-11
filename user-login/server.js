const express = require('express');
const app = express();
app.use(express.json());
const users=[];
//register user
app.get('/', ( req, res) => {
    res.sendFile(__dirname + '/login.html');
});
app.get('/users', (req, res) => {
    res.json(users);
});
app.post('/register', (req, res) => {
    const { username, password } = req.body;
    users.push({ username, password });
    res.send("User registered successfully");
});
//login user
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
        res.send("Login successful");   
    } else {
        res.status(401).send("Invalid username or password");
    }
});
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});