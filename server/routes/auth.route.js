const express = require("express");
const { SignUp, GetUsers, Login, GetUser } = require("../controllers/auth.controller");
const { authenticateToken } = require("../middleware/authenticate");

const router = express.Router();

router.post("/signup", SignUp);
router.post("/login", Login);
router.get("/users", GetUsers);

router.get("/get-user", authenticateToken, GetUser);

module.exports = router;