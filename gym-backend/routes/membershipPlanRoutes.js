const express = require("express");

const {
    getPlans,
    createPlan
} = require("../Controllers/membershipPlanController");

const { verifyAdmin } = require("../middleware");

const membershipPlanRouter = express.Router();

membershipPlanRouter.get("/", getPlans);
membershipPlanRouter.post("/", verifyAdmin, createPlan);

module.exports = membershipPlanRouter;