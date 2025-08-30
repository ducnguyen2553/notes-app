const jwt = require("jsonwebtoken");

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) return res.status(401).json({ error: true, message: "Token missing" });

    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, decode) => {
        if (err) return res.status(403).json({ error: true, message: "Invalid or expired token" });

        req.user = decode.user;// vì bạn sign kiểu { user: userInfo } nên cần lấy lại như sau:
        next();
    });
}

module.exports = {
    authenticateToken
}