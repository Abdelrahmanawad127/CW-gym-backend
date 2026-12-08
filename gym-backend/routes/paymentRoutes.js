const express = require('express');
const {
    createPayment,
    getMyPayments
} = require('../Controllers/paymentController');
const { verifyToken } = require('../middleware');

const paymentRouter = express.Router();

paymentRouter.post('/', verifyToken, createPayment);
paymentRouter.get('/my', verifyToken, getMyPayments);

module.exports = paymentRouter;