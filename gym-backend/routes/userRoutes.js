const express = require("express");

const { getProfile } = require("../Controllers/userController");
const { verifyToken } = require("../middleware");

const userRouter = express.Router();

userRouter.get("/profile", verifyToken, getProfile);

module.exports = userRouter;