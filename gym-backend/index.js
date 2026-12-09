const express = require("express");

const authRouter = require("./routes/authRoutes");
const userRouter = require("./routes/userRoutes");
const membershipPlanRouter = require("./routes/membershipPlanRoutes");
const trainerRouter = require("./routes/trainerRoutes");
const membershipRouter = require("./routes/membershipRoutes");
const paymentRouter = require('./routes/paymentRoutes');
const checkInRouter = require('./routes/checkInRoutes');
const reportRouter = require("./routes/reportRoutes");
const app = express();

app.use(express.json());
app.use("/trainers", trainerRouter);
app.use("/auth", authRouter);
app.use("/users", userRouter);
app.use("/plans", membershipPlanRouter);
app.use("/memberships", membershipRouter);
app.use('/payments', paymentRouter);
app.use('/check-ins', checkInRouter);
app.use("/reports", reportRouter);

module.exports = {
  app,
};