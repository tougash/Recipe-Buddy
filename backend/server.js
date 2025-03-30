const http = require('http');
const config = require("./config.json");
const cors = require('cors');
const { authRouter, validateToken } = require("./routes/auth")

const usersRouter = require("./routes/users");
const profileRouter = require("./routes/profile");
const recipesRouter = require("./routes/recipes");
const recipeAuthRouter = require("./routes/recipe_auth");
const tagsRouter = require("./routes/tags");
const reviewsRouter = require("./routes/reviews");

// Server
const express = require('express');
const app = express();

// Database
const { connectDB } = require("./database.js");

// cors middleware
const allowedOrigins = [
    'http://localhost:8080',
    'http://localhost:3000',
];

console.log(`setting up cors for origins: ${allowedOrigins}`);

const corsOptions = {
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error(`Origin ${origin} not allowed by CORS`));
        }
    },
    methods: 'GET,POST,PUT,DELETE',
    credentials: true,
};
app.use(cors(corsOptions));

// simple logger middleware
app.use((req, res, next) => {
    const origin = req.headers.origin || 'No Origin';
    console.log(`[${new Date().toISOString()}] ${req.method} request to ${req.url} from origin: ${origin}`);
    next();
});

// Body Parser for incoming JSON
const bodyParser = require("body-parser");
app.use(bodyParser.urlencoded({
    limit:"12mb",
    extended: true
}));
app.use(bodyParser.json({limit:"12mb"}));

connectDB();

// Endpoint for Home Page
app.get("/", (req, res) => {
    res.status(200).send("Welcome to Recipe Buddy");
    console.log("Welcome to Recipe Buddy");
    return;
});


// Endpoint for User Creation
app.use("/users", usersRouter);

// Endpoint for Authorization
app.use("/auth", authRouter);

// Endpoint for Non-User Recipe Access
app.use("/recipes", recipesRouter);

// Endpoint for Tag/Tagged data
app.use("/tags", tagsRouter);

// *** IF USER DOES NOT REQUIRE LOGIN, PUT ROUTER BEFORE THIS CODE ***
// *** IF USER DOES REQUIRE LOGIN, PUT ROUTER AFTER THIS CODE ***
app.use((req, res, next) => {
    result = validateToken(req, res);
    if (result) {
        console.log("Successfully Verified");
        //console.log(result.time, result.username);
        res.locals.username = result.username;
        res.locals.userId = result.userId;
        res.locals.bio = result.bio;
    } else {
        console.warn("unable to auth")
    }
    next();
});
// *** END OF THE LOGIN CODE ***

// All other endpoints that require auth should go below this
app.use("/profile", profileRouter);
app.use("/recipe_auth", recipeAuthRouter);
app.use("/reviews", reviewsRouter);

http.createServer(app).listen(config.serverPort, () => {
    console.log(`http server running on port ${config.serverPort}`);
});