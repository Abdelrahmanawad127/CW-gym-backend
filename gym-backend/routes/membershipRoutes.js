const express = require('express');

const {
    createMembership,
    getMyMembership,
    freezeMembership,
    unfreezeMembership,
    cancelMembership
} = require('../Controllers/membershipController');

const { verifyToken } = require('../middleware');

const membershipRouter = express.Router();

membershipRouter.post('/', verifyToken, createMembership);
membershipRouter.get('/my', verifyToken, getMyMembership);
membershipRouter.post('/freeze', verifyToken, freezeMembership);
membershipRouter.post('/unfreeze', verifyToken, unfreezeMembership);
membershipRouter.post('/cancel', verifyToken, cancelMembership);

module.exports = membershipRouter;