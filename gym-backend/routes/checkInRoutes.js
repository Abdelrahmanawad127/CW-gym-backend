const express = require('express');
const {
    createCheckIn,
    getMyCheckIns
} = require('../Controllers/checkInController');
const { verifyToken } = require('../middleware');

const checkInRouter = express.Router();

checkInRouter.post('/', verifyToken, createCheckIn);
checkInRouter.get('/my', verifyToken, getMyCheckIns);

module.exports = checkInRouter;