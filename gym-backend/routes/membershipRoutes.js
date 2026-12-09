const express = require('express');

const {
    createMembership,
    getMyMembership,
    freezeMembership,
    unfreezeMembership,
    cancelMembership,
    renewMembership,
    getExpiringMemberships,
    assignTrainer
} = require('../Controllers/membershipController');

const {
    verifyToken,
    verifyAdmin
} = require('../middleware');

const membershipRouter = express.Router();

membershipRouter.post('/', verifyToken, createMembership);
membershipRouter.get('/my', verifyToken, getMyMembership);
membershipRouter.post('/freeze', verifyToken, freezeMembership);
membershipRouter.post('/unfreeze', verifyToken, unfreezeMembership);
membershipRouter.post('/cancel', verifyToken, cancelMembership);
membershipRouter.post('/renew', verifyToken, renewMembership);
membershipRouter.get('/expiring', verifyAdmin, getExpiringMemberships);
membershipRouter.post('/assign-trainer', verifyToken, assignTrainer);
module.exports = membershipRouter;