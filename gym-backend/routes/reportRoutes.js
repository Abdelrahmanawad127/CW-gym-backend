const express = require('express');

const { getSummary } = require('../Controllers/reportController');
const { verifyAdmin } = require('../middleware');

const reportRouter = express.Router();

reportRouter.get('/summary', verifyAdmin, getSummary);

module.exports = reportRouter;