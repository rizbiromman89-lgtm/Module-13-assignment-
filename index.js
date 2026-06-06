const express = require('express');

const app = express();
const port = 5000;

// Middleware to parse application/json
app.use(express.json());

// 1. Root route
app.get('/', (req, res) => {
    res.send("Server Running Successfully");
});

// 2. Simple String Response
app.get('/welcome', (req, res) => {
    res.send("Welcome to Express Learning");
});

// 3. JSON Response
app.get('/student', (req, res) => {
    res.json({
        name: "John",
        course: "MERN Stack",
        batch: 13
    });
});

// 4. GET Request With URL Query
app.get('/search', (req, res) => {
    // Return the query data as JSON response
    res.json(req.query);
});

// 5. Simple POST Request
app.post('/register', (req, res) => {
    // Return the submitted data
    res.json(req.body);
});

// 6. POST Request With URL Query
app.post('/product', (req, res) => {
    // Read and return the query parameter
    res.json(req.query);
});

// 7. POST Request With Header Properties
app.post('/login', (req, res) => {
    // Read request headers
    const username = req.headers['username'];
    const password = req.headers['password'];
    
    // Return them as JSON response
    res.json({ username, password });
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
