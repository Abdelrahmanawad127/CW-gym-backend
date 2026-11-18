const express = require("express");

const {
  getAllTrainers,
  createTrainer,
} = require("../Controllers/trainerController");

const { verifyAdmin } = require("../middleware");

const trainerRouter = express.Router();

trainerRouter.get("/", getAllTrainers);

trainerRouter.post(
  "/",
  verifyAdmin,
  createTrainer
);

module.exports = trainerRouter;