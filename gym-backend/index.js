const express = require("express");

const authRouter = require("./routes/authRoutes");
const userRouter = require("./routes/userRoutes");
const membershipPlanRouter = require("./routes/membershipPlanRoutes");
const trainerRouter = require("./routes/trainerRoutes");
const membershipRouter = require("./routes/membershipRoutes");
const paymentRouter = require("./routes/paymentRoutes");
const checkInRouter = require("./routes/checkInRoutes");

const app = express();

app.use(express.json());

app.use((req, res, next) => {
  res.header(
  "Access-Control-Allow-Origin",
  "http://localhost:5500"
);

  res.header(
    "Access-Control-Allow-Credentials",
    "true"
  );

  res.header(
    "Access-Control-Allow-Headers",
    "Content-Type"
  );

  res.header(
    "Access-Control-Allow-Methods",
    "GET,POST,PUT,DELETE,OPTIONS"
  );

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

app.use("/auth", authRouter);
app.use("/users", userRouter);
app.use("/plans", membershipPlanRouter);
app.use("/trainers", trainerRouter);
app.use("/memberships", membershipRouter);
app.use("/payments", paymentRouter);
app.use("/check-ins", checkInRouter);

module.exports = {
  app,
};