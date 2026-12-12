const { db } = require('../db');

const getSummary = async (req, res) => {
    try {
        const [memberships] = await db.query(
            `SELECT *
             FROM memberships
             WHERE status = 'active'`
        );

        const [payments] = await db.query(
            `SELECT *
             FROM payments`
        );

        return res.status(200).json({
            status: 'success',
            data: {
                memberships,
                payments
            }
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Database error'
        });
    }
};

module.exports = {
    getSummary
};