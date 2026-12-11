const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { db } = require("../db");

require("dotenv").config();

const {
  sanitizeInput,
  validateRequired,
  validateEmail,
  validatePassword,
} = require("../utils/validators");

const signToken = (id, role) => {
  return jwt.sign(
    {
      id,
      role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN,
    }
  );
};

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: false,
  path: "/",
  maxAge: 24 * 60 * 60 * 1000,
};

const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  const cleanName = sanitizeInput(name);
  const cleanEmail = sanitizeInput(email);

  const requiredError = validateRequired(
    {
      name: cleanName,
      email: cleanEmail,
      password,
    },
    ["name", "email", "password"]
  );

  if (requiredError) {
    return res.status(400).json({
      message: requiredError,
    });
  }

  const emailError = validateEmail(cleanEmail);

  if (emailError) {
    return res.status(400).json({
      message: emailError,
    });
  }

  const passwordError = validatePassword(password);

  if (passwordError) {
    return res.status(400).json({
      message: passwordError,
    });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 12);

    const query = `
      INSERT INTO users (name, email, password, role)
      VALUES (?, ?, ?, ?)
    `;

    const [result] = await db.query(query, [
      cleanName,
      cleanEmail,
      hashedPassword,
      "member",
    ]);

    const token = signToken(result.insertId, "member");

    res.cookie("token", token, cookieOptions);

    return res.status(201).json({
      message: "User registered successfully",
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        message: "Email already exists",
      });
    }

    return res.status(500).json({
      message: "Registration error",
    });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const cleanEmail = sanitizeInput(email);

  if (!cleanEmail || !password) {
    console.log("Login failed: email or password is missing");

    return res.status(400).json({
      message: "Email and password are required",
    });
  }

  const query = `
    SELECT id, name, email, password, role
    FROM users
    WHERE email = ?
  `;

  try {
    const [users] = await db.query(query, [cleanEmail]);

    if (users.length === 0) {
      console.log("Login failed: invalid email or password");

      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const user = users[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      console.log("Login failed: incorrect password");

      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = signToken(user.id, user.role);

    res.cookie("token", token, cookieOptions);

    console.log("Login successful:", user.id);

    return res.status(200).json({
      message: "User logged in successfully",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.log("Login error:", error.message);

    return res.status(500).json({
      message: "Login error",
    });
  }
};

const logoutUser = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    path: "/",
  });

  console.log("User logged out");

  return res.status(200).json({
    message: "Logged out successfully",
  });
};

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
};