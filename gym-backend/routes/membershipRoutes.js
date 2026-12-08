const express = require('express');

const {
    createMembership,
    getMyMembership,
    freezeMembership,
    unfreezeMembership
} = require('../Controllers/membershipController');

const { verifyToken } = require('../middleware');

const membershipRouter = express.Router();

membershipRouter.post('/', verifyToken, createMembership);
membershipRouter.get('/my', verifyToken, getMyMembership);
membershipRouter.post('/freeze', verifyToken, freezeMembership);
membershipRouter.post('/unfreeze', verifyToken, unfreezeMembership);

module.exports = membershipRouter;