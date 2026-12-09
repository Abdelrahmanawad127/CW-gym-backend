const { db } = require('../db');

const getSummary = async (req, res) => {
    const query = `
        SELECT
        (SELECT COUNT(*)
         FROM memberships
         WHERE status = 'active') AS activeMembers,

        (SELECT COALESCE(SUM(amount), 0)
         FROM payments) AS totalRevenue
    `;

    try {
        const [rows] = await db.query(query);

        return res.status(200).json({
            status: 'success',
            data: rows[0]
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