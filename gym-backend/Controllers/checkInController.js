const { db } = require('../db');

const createCheckIn = async (req, res) => {
    const query = `
        SELECT id
        FROM memberships
        WHERE user_id = ?
        AND status = 'active'
        AND start_date <= CURDATE()
        AND expiry_date >= CURDATE()
    `;

    try {
        const [memberships] = await db.query(query, [req.user.id]);

        if (memberships.length === 0) {
            return res.status(400).json({
                message: 'You do not have an active membership'
            });
        }

        const insertQuery = `
            INSERT INTO check_ins
            (user_id, membership_id)
            VALUES (?, ?)
        `;

        const [result] = await db.query(insertQuery, [
            req.user.id,
            memberships[0].id
        ]);

        return res.status(201).json({
            message: 'Check-in recorded successfully',
            checkInId: result.insertId
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Database error'
        });
    }
};

const getMyCheckIns = async (req, res) => {
    try {
        const [checkIns] = await db.query(
            `SELECT * FROM check_ins WHERE user_id = ?`,
            [req.user.id]
        );

        return res.status(200).json({
            status: 'success',
            data: checkIns
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Database error'
        });
    }
};

module.exports = {
    createCheckIn,
    getMyCheckIns
};