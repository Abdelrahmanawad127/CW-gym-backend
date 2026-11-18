const express = require("express");

const {
  getAllPlans,
  createPlan,
} = require("../Controllers/membershipPlanController");

const { verifyAdmin } = require("../middleware");

const membershipPlanRouter = express.Router();

membershipPlanRouter.get("/", getAllPlans);

membershipPlanRouter.post(
  "/",
  verifyAdmin,
  createPlan
);

module.exports = membershipPlanRouter;