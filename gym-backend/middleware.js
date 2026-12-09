const jwt = require("jsonwebtoken");
require("dotenv").config();

const verifyToken = (req, res, next) => {
  const cookies = req.headers.cookie || "";

  const tokenCookie = cookies
    .split(";")
    .find((cookie) => cookie.trim().startsWith("token="));

  if (!tokenCookie) {
    return res.status(401).json({
      message: "Authentication token is missing",
    });
  }

  const token = tokenCookie.split("=")[1];

  jwt.verify(token, process.env.JWT_SECRET, (error, decoded) => {
    if (error) {
      return res.status(401).json({
        message: "Invalid or expired token",
      });
    }

    req.user = {
      id: decoded.id,
      role: decoded.role,
    };

    next();
  });
};

const verifyAdmin = (req, res, next) => {
  verifyToken(req, res, () => {
    if (req.user.role !== "admin") {
      return res.status(403).json({
        message: "Admins only",
      });
    }

    next();
  });
};

module.exports = {
  verifyToken,
  verifyAdmin,
};