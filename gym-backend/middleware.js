const jwt = require("jsonwebtoken");

require("dotenv").config();

const verifyToken = (req, res, next) => {
  const cookies = req.headers.cookie || "";

  const tokenCookie = cookies
    .split(";")
    .find((cookie) => cookie.trim().startsWith("token="));

  if (!tokenCookie) {
    console.log("Unauthorized access: token is missing");

    return res.status(401).json({
      message: "Authentication token is missing",
    });
  }

  const token = tokenCookie
    .trim()
    .substring("token=".length);

  jwt.verify(token, process.env.JWT_SECRET, (error, decoded) => {
    if (error) {
      console.log("Unauthorized access: invalid or expired token");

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
      console.log(
        "Unauthorized admin access by user:",
        req.user.id
      );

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