const { db } = require("../db");

const getAllPlans = async (req, res) => {
  try {
    const query = `
      SELECT
        id,
        name,
        price,
        duration_months,
        description,
        active
      FROM membership_plans
      WHERE active = TRUE
    `;

    const [plans] = await db.query(query);

    return res.status(200).json({
      status: "success",
      results: plans.length,
      data: plans,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Database error",
    });
  }
};

const createPlan = async (req, res) => {
  const {
    name,
    price,
    duration_months,
    description,
  } = req.body;

  if (!name || price === undefined || !duration_months) {
    return res.status(400).json({
      message: "Name, price, and duration are required",
    });
  }

  if (Number(price) <= 0 || Number(duration_months) <= 0) {
    return res.status(400).json({
      message: "Price and duration must be greater than zero",
    });
  }

  const query = `
    INSERT INTO membership_plans
      (name, price, duration_months, description)
    VALUES (?, ?, ?, ?)
  `;

  try {
    const [result] = await db.query(query, [
      name,
      price,
      duration_months,
      description || null,
    ]);

    return res.status(201).json({
      message: "Membership plan created successfully",
      planId: result.insertId,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Database error",
    });
  }
};

module.exports = {
  getAllPlans,
  createPlan,
};