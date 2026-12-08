const { db } = require('../db');

const createMembership = async (req, res) => {
    const { plan_id } = req.body;

    if (!plan_id) {
        return res.status(400).json({
            message: 'Plan ID is required'
        });
    }

    const query = `
        INSERT INTO memberships
        (user_id, plan_id, start_date, expiry_date, status)
        SELECT ?, id, CURDATE(),
        DATE_ADD(CURDATE(), INTERVAL duration_months MONTH),
        'active'
        FROM membership_plans
        WHERE id = ? AND active = TRUE
    `;

    try {
        const [result] = await db.query(query, [
            req.user.id,
            plan_id
        ]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Membership plan not found'
            });
        }

        return res.status(201).json({
            message: 'Membership created successfully',
            membershipId: result.insertId
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Database error'
        });
    }
};

const getMyMembership = async (req, res) => {
    const query = `
        SELECT m.*, p.name AS plan_name, p.price
        FROM memberships AS m
        JOIN membership_plans AS p
        ON m.plan_id = p.id
        WHERE m.user_id = ?
    `;

    try {
        const [memberships] = await db.query(query, [req.user.id]);

        return res.status(200).json({
            status: 'success',
            data: memberships
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Database error'
        });
    }
};
const freezeMembership = async (req, res) => {
    const { membership_id } = req.body;

    if (!membership_id) {
        return res.status(400).json({
            message: 'Membership ID is required'
        });
    }

    const query = `
        UPDATE memberships
        SET status = 'frozen'
        WHERE id = ? AND user_id = ? AND status = 'active'
    `;

    try {
        const [result] = await db.query(query, [
            membership_id,
            req.user.id
        ]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Active membership not found'
            });
        }

        return res.status(200).json({
            message: 'Membership frozen successfully'
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Database error'
        });
    }
};

const unfreezeMembership = async (req, res) => {
    const { membership_id } = req.body;

    if (!membership_id) {
        return res.status(400).json({
            message: 'Membership ID is required'
        });
    }

    const query = `
        UPDATE memberships
        SET status = 'active'
        WHERE id = ? AND user_id = ? AND status = 'frozen'
    `;

    try {
        const [result] = await db.query(query, [
            membership_id,
            req.user.id
        ]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Frozen membership not found'
            });
        }

        return res.status(200).json({
            message: 'Membership unfrozen successfully'
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Database error'
        });
    }
};
const cancelMembership = async (req, res) => {
    const { membership_id } = req.body;

    if (!membership_id) {
        return res.status(400).json({
            message: 'Membership ID is required'
        });
    }

    const query = `
        UPDATE memberships
        SET status = 'cancelled'
        WHERE id = ? AND user_id = ? AND status IN ('active', 'frozen')
    `;

    try {
        const [result] = await db.query(query, [
            membership_id,
            req.user.id
        ]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Membership not found'
            });
        }

        return res.status(200).json({
            message: 'Membership cancelled successfully'
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Database error'
        });
    }
};
module.exports = {
    createMembership,
    getMyMembership,
    freezeMembership,
    unfreezeMembership,
    cancelMembership
};