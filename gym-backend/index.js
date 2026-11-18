const express = require("express");

const authRouter = require("./routes/authRoutes");
const userRouter = require("./routes/userRoutes");
const membershipPlanRouter = require("./routes/membershipPlanRoutes");

const app = express();

app.use(express.json());

app.use("/auth", authRouter);
app.use("/users", userRouter);
app.use("/plans", membershipPlanRouter);

module.exports = {
  app,
};