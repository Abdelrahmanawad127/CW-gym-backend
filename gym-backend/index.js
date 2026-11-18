const express = require("express");
const authRouter = require("./routes/authRoutes");
const userRouter = require("./routes/userRoutes");
const app = express();

app.use(express.json());
app.use("/users", userRouter);
app.use("/auth", authRouter);

module.exports = {
  app,
};