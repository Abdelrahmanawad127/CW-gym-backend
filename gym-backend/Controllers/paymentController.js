const { db } = require('../db');

const createPayment = async (req, res) => {
    const { membership_id } = req.body;

    if (!membership_id) {
        return res.status(400).json({
            message: 'Membership ID is required'
        });
    }

    const membershipQuery = `
        SELECT m.id, p.price
        FROM memberships AS m
        JOIN membership_plans AS p
        ON m.plan_id = p.id
        WHERE m.id = ? AND m.user_id = ?
    `;

    try {
        const [memberships] = await db.query(membershipQuery, [
            membership_id,
            req.user.id
        ]);

        if (memberships.length === 0) {
            return res.status(404).json({
                message: 'Membership not found'
            });
        }

        const query = `
            INSERT INTO payments
            (user_id, membership_id, amount, status)
            VALUES (?, ?, ?, 'successful')
        `;

        const [result] = await db.query(query, [
            req.user.id,
            membership_id,
            memberships[0].price
        ]);

        return res.status(201).json({
            message: 'Payment created successfully',
            paymentId: result.insertId
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Database error'
        });
    }
};

const getMyPayments = async (req, res) => {
    try {
        const [payments] = await db.query(
            'SELECT * FROM payments WHERE user_id = ?',
            [req.user.id]
        );

        return res.status(200).json({
            status: 'success',
            data: payments
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Database error'
        });
    }
};

module.exports = {
    createPayment,
    getMyPayments
};