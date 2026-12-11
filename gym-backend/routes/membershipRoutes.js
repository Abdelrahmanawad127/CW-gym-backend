const express = require("express");

const {
    createMembership,
    getMyMembership
} = require("../Controllers/membershipController");

const {
    verifyToken
} = require("../middleware");

const membershipRouter = express.Router();

membershipRouter.post(
    "/",
    verifyToken,
    createMembership
);

membershipRouter.get(
    "/my",
    verifyToken,
    getMyMembership
);

module.exports = membershipRouter;