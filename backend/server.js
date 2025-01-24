const http = require('http');
const config = require("./config.json");

const express = require('express');
const app = express();

app.get("/", (req, res) => {
    res.status(200).send("Welcome to Recipe Buddy");
    console.log("Welcome to Recipe Buddy");
    return;
});

http.createServer(app).listen(config.serverPort, () => {
    console.log(`http server running on port ${config.serverPort}`);
});