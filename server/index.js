const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/connectDB.js");
const { authenticateToken } = require("./middleware/authenticate.js")
const AuthRoute = require("./routes/auth.route.js")
const NoteRoute = require("./routes/note.route.js")


const app = express();
app.use(cors(process.env.CLIENT_URL || "http://localhost:5173"));
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // parse body form

app.get("/", (req, res) => {
    res.json("Hello backend!")
})

//create
app.use("/auth", AuthRoute);
app.use("/notes", NoteRoute);

const PORT = 8000;

app.listen(PORT, () => {
    connectDB();
    console.log(`Server running at http://localhost:${PORT}`);
});

module.exports = app;