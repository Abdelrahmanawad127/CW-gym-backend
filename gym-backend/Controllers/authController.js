const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { db } = require("../db.js");

const signToken = (id, role) => {
return jwt.sign(
  { id, role },
  process.env.JWT_SECRET,
  {
    expiresIn: process.env.JWT_EXPIRES_IN,
  }
  );
};
const signUp = (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({
      message: "Name, email, and password are required",
    });
  }

  bcrypt.hash(password, 12, (err, hashedPassword) => {
    if (err) {
    return res.status(500).json({
      message: "Error hashing password",
    });
    }

    const query = `
      INSERT INTO users (name, email, password, role)
      VALUES (?, ?, ?, ?)
    `;

    db.query(
      query,
      [name, email, hashedPassword, "member"],
      (err, result) => {
        if (err) {
          if (err.code === "ER_DUP_ENTRY") {
            return res.status(400).json({
              message: "Email already exists",
            });
          }

          return res.status(500).json({
            message: "Database error",
          });
        }

        const token = signToken(result.insertId, "member");

        res.status(201).json({
          message: "Registration successful",
          token,
        });
      }
    );
  });
};

const login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required",
    });
  }

  const query = `
    SELECT * FROM users
    WHERE email = ?
  `;

  db.query(query, [email], (err, rows) => {
    if (err) {
      return res.status(500).json({
        message: "Database error",
      });
    }

    if (rows.length === 0) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const user = rows[0];

    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err) {
        return res.status(500).json({
          message: "Error checking password",
        });
      }

      if (!isMatch) {
        return res.status(401).json({
          message: "Invalid email or password",
        });
      }

      const token = signToken(user.id, user.role);

      res.status(200).json({
        message: "Login successful",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
        token,
      });
    });
  });
};
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Authentication token is missing",
    });
  }

  const token = authHeader.split(" ")[1];

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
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
        message: "Access denied. Admins only",
      });
    }

    next();
  });
};


module.exports = {
  signUp,
  login,
  verifyToken,
  verifyAdmin,
};