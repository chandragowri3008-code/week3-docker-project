const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send(`
        <h1>Welcome to My Docker Project!</h1>
        <h2>Week 3 - Containerization</h2>
        <p>Successfully running inside Docker.</p>
    `);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});