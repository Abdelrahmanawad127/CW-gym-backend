const jwt = require("jsonwebtoken");

require("dotenv").config();

const verifyToken = (req, res, next) => {
  const cookies = req.headers.cookie || "";

  let token;

  for (const cookie of cookies.split(";")) {
    const value = cookie.trim();

    if (value.startsWith("token=")) {
      token = value.replace("token=", "");
      break;
    }
  }

  if (token === undefined) {
    console.log("Unauthorized access: token is missing");

    return res.status(401).json({
      message: "Authentication token is missing",
    });
  }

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
      console.log("Unauthorized admin access by user:", req.user.id);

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